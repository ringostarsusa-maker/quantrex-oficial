/**
 * Google Drive Integration
 * Stores documents, reports, and exported files
 */

export interface DriveFile {
  name: string;
  mimeType: string;
  content: Blob | string;
  folderId?: string;
}

/**
 * Upload file to Google Drive
 * Uses MCP Google Drive connector via backend
 */
export async function uploadToDrive(file: DriveFile): Promise<{ fileId: string; url: string } | null> {
  try {
    const formData = new FormData();
    
    if (file.content instanceof Blob) {
      formData.append('file', file.content, file.name);
    } else {
      formData.append('file', new Blob([file.content], { type: file.mimeType }), file.name);
    }
    
    formData.append('name', file.name);
    formData.append('mimeType', file.mimeType);
    if (file.folderId) {
      formData.append('folderId', file.folderId);
    }

    const response = await fetch('/api/integrations/drive/upload', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      console.error('Drive upload failed:', response.statusText);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Error uploading to Drive:', error);
    return null;
  }
}

/**
 * Save exported report to Drive
 */
export async function saveReportToDrive(
  reportName: string,
  reportContent: Blob,
  format: 'pdf' | 'csv' | 'png'
): Promise<{ fileId: string; url: string } | null> {
  const mimeTypes = {
    pdf: 'application/pdf',
    csv: 'text/csv',
    png: 'image/png',
  };

  return uploadToDrive({
    name: `${reportName}.${format}`,
    mimeType: mimeTypes[format],
    content: reportContent,
    folderId: process.env.VITE_GOOGLE_DRIVE_FOLDER_ID,
  });
}

/**
 * Save lead document to Drive
 */
export async function saveLeadDocumentToDrive(
  leadName: string,
  leadEmail: string,
  leadData: Record<string, string>
): Promise<{ fileId: string; url: string } | null> {
  const content = `
Lead Information
================

Name: ${leadName}
Email: ${leadEmail}
Date: ${new Date().toLocaleString()}

Details:
${Object.entries(leadData)
  .map(([key, value]) => `${key}: ${value}`)
  .join('\n')}
  `;

  return uploadToDrive({
    name: `Lead_${leadName}_${Date.now()}.txt`,
    mimeType: 'text/plain',
    content: content,
    folderId: process.env.VITE_GOOGLE_DRIVE_FOLDER_ID,
  });
}
