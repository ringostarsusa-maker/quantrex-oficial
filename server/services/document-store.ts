import fs from "fs";
import path from "path";
import * as pdfParseModule from "pdf-parse";
const pdfParse = (pdfParseModule as { default?: typeof pdfParseModule }).default || pdfParseModule;
import * as XLSX from "xlsx";

const UPLOADS_DIR = path.join(process.cwd(), "uploads");

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export interface StoredDocument {
  id: string;
  userId: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  textContent: string;
  metadata: Record<string, unknown>;
  uploadedAt: Date;
}

const documents: Map<string, StoredDocument> = new Map();
const userDocuments: Map<string, string[]> = new Map();

const MAX_DOCUMENTS_PER_USER = 20;
const MAX_TEXT_SIZE_PER_DOC = 100000;
const MAX_TOTAL_TEXT_PER_USER = 500000;

function generateId(): string {
  return `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(buffer);
    return data.text;
  } catch (error) {
    console.error("PDF extraction error:", error);
    throw new Error("Failed to extract text from PDF");
  }
}

export function extractTextFromExcel(buffer: Buffer): string {
  try {
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const texts: string[] = [];

    for (const sheetName of workbook.SheetNames) {
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as unknown[][];
      
      texts.push(`=== ${sheetName} ===`);
      for (const row of json) {
        if (Array.isArray(row) && row.length > 0) {
          texts.push(row.join(" | "));
        }
      }
    }

    return texts.join("\n");
  } catch (error) {
    console.error("Excel extraction error:", error);
    throw new Error("Failed to extract text from Excel file");
  }
}

export function extractTextFromCSV(buffer: Buffer): string {
  try {
    const content = buffer.toString("utf-8");
    return content;
  } catch (error) {
    console.error("CSV extraction error:", error);
    throw new Error("Failed to extract text from CSV file");
  }
}

export async function processDocument(
  userId: string,
  file: Express.Multer.File
): Promise<StoredDocument> {
  const userDocs = userDocuments.get(userId) || [];
  if (userDocs.length >= MAX_DOCUMENTS_PER_USER) {
    throw new Error(`Limite de ${MAX_DOCUMENTS_PER_USER} documentos atingido. Remova alguns antes de adicionar novos.`);
  }

  const currentTotalText = userDocs.reduce((sum, docId) => {
    const doc = documents.get(docId);
    return sum + (doc?.textContent.length || 0);
  }, 0);

  const docId = generateId();
  const ext = path.extname(file.originalname).toLowerCase();
  
  let textContent = "";
  const metadata: Record<string, unknown> = {
    extension: ext,
  };

  try {
    if (ext === ".pdf") {
      textContent = await extractTextFromPDF(file.buffer);
      metadata.type = "pdf";
    } else if (ext === ".xlsx" || ext === ".xls") {
      textContent = extractTextFromExcel(file.buffer);
      metadata.type = "excel";
    } else if (ext === ".csv") {
      textContent = extractTextFromCSV(file.buffer);
      metadata.type = "csv";
    } else if (ext === ".txt" || ext === ".md") {
      textContent = file.buffer.toString("utf-8");
      metadata.type = "text";
    } else {
      throw new Error(`Unsupported file type: ${ext}`);
    }
  } catch (error) {
    console.error("Document processing error:", error);
    throw error;
  }

  textContent = textContent.substring(0, MAX_TEXT_SIZE_PER_DOC);

  if (currentTotalText + textContent.length > MAX_TOTAL_TEXT_PER_USER) {
    throw new Error("Limite de texto total atingido. Remova alguns documentos antes de adicionar novos.");
  }

  const doc: StoredDocument = {
    id: docId,
    userId,
    filename: `${docId}${ext}`,
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    textContent,
    metadata,
    uploadedAt: new Date(),
  };

  documents.set(docId, doc);
  userDocs.push(docId);
  userDocuments.set(userId, userDocs);

  return doc;
}

export function getDocument(docId: string): StoredDocument | undefined {
  return documents.get(docId);
}

export function getUserDocuments(userId: string): StoredDocument[] {
  const docIds = userDocuments.get(userId) || [];
  return docIds.map(id => documents.get(id)).filter(Boolean) as StoredDocument[];
}

export function deleteDocument(userId: string, docId: string): boolean {
  const doc = documents.get(docId);
  if (!doc || doc.userId !== userId) {
    return false;
  }

  documents.delete(docId);
  
  const userDocs = userDocuments.get(userId) || [];
  const index = userDocs.indexOf(docId);
  if (index > -1) {
    userDocs.splice(index, 1);
    userDocuments.set(userId, userDocs);
  }

  return true;
}

export function getDocumentsText(docIds: string[]): string {
  const texts: string[] = [];
  
  for (const docId of docIds) {
    const doc = documents.get(docId);
    if (doc) {
      texts.push(`=== Documento: ${doc.originalName} ===\n${doc.textContent}`);
    }
  }
  
  return texts.join("\n\n---\n\n");
}
