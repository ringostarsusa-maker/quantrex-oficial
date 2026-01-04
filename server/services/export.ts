/**
 * Export Service - Exportar leads em CSV e PDF
 */

import { PDFDocument, rgb, degrees } from 'pdf-lib';
import Papa from 'papaparse';

export interface ExportLead {
  id: string;
  name: string;
  email: string;
  company: string;
  industry: string;
  score: number;
  priority: string;
  status: string;
  createdAt: string;
  notes: string;
}

export interface ExportStats {
  totalLeads: number;
  hotLeads: number;
  highLeads: number;
  mediumLeads: number;
  lowLeads: number;
  conversionRate: number;
  avgScore: number;
}

/**
 * Exportar leads em CSV
 */
export function exportLeadsToCSV(leads: ExportLead[], stats?: ExportStats): string {
  const data = leads.map((lead) => ({
    'ID': lead.id,
    'Nome': lead.name,
    'Email': lead.email,
    'Empresa': lead.company,
    'Setor': lead.industry,
    'Score': lead.score,
    'Prioridade': lead.priority,
    'Status': lead.status,
    'Data': lead.createdAt,
    'Notas': lead.notes,
  }));

  const csv = Papa.unparse(data);
  return csv;
}

/**
 * Exportar leads em PDF
 */
export async function exportLeadsToPDF(leads: ExportLead[], stats: ExportStats): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([612, 792]); // Letter size
  let yPosition = 750;

  const fontSize = 12;
  const smallFontSize = 10;
  const margin = 50;
  const pageWidth = 612;
  const contentWidth = pageWidth - 2 * margin;

  // Helper function to add text
  const addText = (text: string, size: number, bold: boolean = false, color = rgb(0, 0, 0)) => {
    if (yPosition < 50) {
      page = pdfDoc.addPage([612, 792]);
      yPosition = 750;
    }
    page.drawText(text, {
      x: margin,
      y: yPosition,
      size,
      color,
      font: bold ? undefined : undefined,
    });
    yPosition -= size + 8;
  };

  // Title
  addText('Relatório de Leads - Quantrex', 18, true, rgb(0, 51, 102));
  yPosition -= 10;

  // Stats Section
  addText('Estatísticas Gerais', 14, true);
  addText(`Total de Leads: ${stats.totalLeads}`, smallFontSize);
  addText(`Leads Hot: ${stats.hotLeads}`, smallFontSize);
  addText(`Leads High: ${stats.highLeads}`, smallFontSize);
  addText(`Leads Medium: ${stats.mediumLeads}`, smallFontSize);
  addText(`Leads Low: ${stats.lowLeads}`, smallFontSize);
  addText(`Score Médio: ${stats.avgScore.toFixed(1)}`, smallFontSize);
  addText(`Taxa de Conversão: ${(stats.conversionRate * 100).toFixed(1)}%`, smallFontSize);
  yPosition -= 10;

  // Leads Table Header
  addText('Leads Detalhados', 14, true);
  yPosition -= 5;

  // Table headers
  const colWidths = [80, 100, 80, 70, 50, 60];
  const headers = ['Nome', 'Email', 'Empresa', 'Score', 'Prioridade', 'Status'];
  
  let xPos = margin;
  for (let i = 0; i < headers.length; i++) {
    page.drawText(headers[i], {
      x: xPos,
      y: yPosition,
      size: smallFontSize,
      color: rgb(255, 255, 255),
    });
    xPos += colWidths[i];
  }

  // Draw header background
  page.drawRectangle({
    x: margin,
    y: yPosition - 5,
    width: contentWidth,
    height: smallFontSize + 6,
    color: rgb(0, 51, 102),
  });

  yPosition -= 20;

  // Table rows
  for (const lead of leads) {
    if (yPosition < 50) {
      page = pdfDoc.addPage([612, 792]);
      yPosition = 750;
    }

    xPos = margin;
    const rowData = [
      lead.name.substring(0, 15),
      lead.email.substring(0, 20),
      lead.company.substring(0, 12),
      lead.score.toString(),
      lead.priority,
      lead.status,
    ];

    for (let i = 0; i < rowData.length; i++) {
      page.drawText(rowData[i], {
        x: xPos,
        y: yPosition,
        size: 9,
        color: rgb(0, 0, 0),
      });
      xPos += colWidths[i];
    }

    yPosition -= 15;
  }

  // Footer
  yPosition -= 20;
  addText(`Gerado em: ${new Date().toLocaleDateString('pt-BR')}`, smallFontSize, false, rgb(128, 128, 128));

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

/**
 * Calcular estatísticas dos leads
 */
export function calculateStats(leads: ExportLead[]): ExportStats {
  const hotLeads = leads.filter((l) => l.priority === 'hot').length;
  const highLeads = leads.filter((l) => l.priority === 'high').length;
  const mediumLeads = leads.filter((l) => l.priority === 'medium').length;
  const lowLeads = leads.filter((l) => l.priority === 'low').length;

  const convertedLeads = leads.filter((l) => l.status === 'converted').length;
  const conversionRate = leads.length > 0 ? convertedLeads / leads.length : 0;

  const avgScore = leads.length > 0 ? leads.reduce((sum, l) => sum + l.score, 0) / leads.length : 0;

  return {
    totalLeads: leads.length,
    hotLeads,
    highLeads,
    mediumLeads,
    lowLeads,
    conversionRate,
    avgScore,
  };
}
