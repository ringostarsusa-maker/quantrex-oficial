import { google } from "googleapis";

let connectionSettings: Record<string, unknown> | null = null;

async function getAccessToken(): Promise<string> {
  const settings = connectionSettings as { settings?: { expires_at?: string; access_token?: string; oauth?: { credentials?: { access_token?: string } } } } | null;
  
  if (settings?.settings?.expires_at && new Date(settings.settings.expires_at).getTime() > Date.now()) {
    return settings.settings.access_token || "";
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? "repl " + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? "depl " + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken || !hostname) {
    throw new Error("Google Drive not connected - missing Replit connector credentials");
  }

  const response = await fetch(
    "https://" + hostname + "/api/v2/connection?include_secrets=true&connector_names=google-drive",
    {
      headers: {
        "Accept": "application/json",
        "X_REPLIT_TOKEN": xReplitToken
      }
    }
  );

  const data = await response.json() as { items?: Array<Record<string, unknown>> };
  connectionSettings = data.items?.[0] || null;

  const newSettings = connectionSettings as { settings?: { access_token?: string; oauth?: { credentials?: { access_token?: string } } } } | null;
  const accessToken = newSettings?.settings?.access_token || newSettings?.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error("Google Drive not connected");
  }
  
  return accessToken;
}

async function getDriveClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.drive({ version: "v3", auth: oauth2Client });
}

export async function isGoogleDriveConnected(): Promise<boolean> {
  try {
    await getAccessToken();
    return true;
  } catch {
    return false;
  }
}

export async function listDriveFiles(folderId?: string): Promise<Array<{ id: string; name: string; mimeType: string }>> {
  const drive = await getDriveClient();
  
  const query = folderId 
    ? `'${folderId}' in parents and trashed = false`
    : "trashed = false";

  const response = await drive.files.list({
    q: query,
    fields: "files(id, name, mimeType)",
    pageSize: 50,
    orderBy: "modifiedTime desc"
  });

  return (response.data.files || []).map(f => ({
    id: f.id || "",
    name: f.name || "",
    mimeType: f.mimeType || ""
  }));
}

export async function downloadDriveFile(fileId: string): Promise<{ content: Buffer; name: string; mimeType: string }> {
  const drive = await getDriveClient();
  
  const metadata = await drive.files.get({
    fileId,
    fields: "name, mimeType"
  });

  const mimeType = metadata.data.mimeType || "";
  const name = metadata.data.name || "";

  if (mimeType === "application/vnd.google-apps.document") {
    const response = await drive.files.export({
      fileId,
      mimeType: "text/plain"
    }, { responseType: "arraybuffer" });
    
    return {
      content: Buffer.from(response.data as ArrayBuffer),
      name: name + ".txt",
      mimeType: "text/plain"
    };
  }

  if (mimeType === "application/vnd.google-apps.spreadsheet") {
    const response = await drive.files.export({
      fileId,
      mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    }, { responseType: "arraybuffer" });
    
    return {
      content: Buffer.from(response.data as ArrayBuffer),
      name: name + ".xlsx",
      mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    };
  }

  const response = await drive.files.get({
    fileId,
    alt: "media"
  }, { responseType: "arraybuffer" });

  return {
    content: Buffer.from(response.data as ArrayBuffer),
    name,
    mimeType
  };
}

export async function uploadToDrive(
  name: string, 
  content: string | Buffer, 
  mimeType: string,
  folderId?: string
): Promise<{ id: string; webViewLink: string }> {
  const drive = await getDriveClient();

  const fileMetadata: { name: string; parents?: string[] } = { name };
  if (folderId) {
    fileMetadata.parents = [folderId];
  }

  const media = {
    mimeType,
    body: typeof content === "string" ? Buffer.from(content) : content
  };

  const response = await drive.files.create({
    requestBody: fileMetadata,
    media,
    fields: "id, webViewLink"
  });

  return {
    id: response.data.id || "",
    webViewLink: response.data.webViewLink || ""
  };
}
