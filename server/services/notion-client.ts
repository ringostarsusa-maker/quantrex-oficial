import { Client } from '@notionhq/client';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  if (!hostname) {
    throw new Error('REPLIT_CONNECTORS_HOSTNAME not configured');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=notion',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Notion not connected. Please connect Notion in the Replit integrations panel.');
  }
  return accessToken;
}

export async function getNotionClient() {
  const accessToken = await getAccessToken();
  return new Client({ auth: accessToken });
}

export async function isNotionConnected(): Promise<boolean> {
  try {
    await getAccessToken();
    return true;
  } catch {
    return false;
  }
}

export async function createDatabaseEntry(databaseId: string, properties: Record<string, any>): Promise<any> {
  try {
    const notion = await getNotionClient();
    const response = await notion.pages.create({
      parent: { database_id: databaseId },
      properties
    });
    return response;
  } catch (error) {
    console.error('Error creating Notion entry:', error);
    throw error;
  }
}

export async function queryDatabase(databaseId: string, filter?: any): Promise<any[]> {
  try {
    const notion = await getNotionClient();
    const response = await notion.databases.query({
      database_id: databaseId,
      filter
    });
    return response.results;
  } catch (error) {
    console.error('Error querying Notion database:', error);
    return [];
  }
}

export async function getPage(pageId: string): Promise<any> {
  try {
    const notion = await getNotionClient();
    const response = await notion.pages.retrieve({ page_id: pageId });
    return response;
  } catch (error) {
    console.error('Error getting Notion page:', error);
    throw error;
  }
}

export async function getPageContent(blockId: string): Promise<string> {
  try {
    const notion = await getNotionClient();
    const blocks = await notion.blocks.children.list({ block_id: blockId });
    
    let content = '';
    for (const block of blocks.results) {
      const blockData = block as any;
      if (blockData.type === 'paragraph' && blockData.paragraph?.rich_text) {
        content += blockData.paragraph.rich_text.map((t: any) => t.plain_text).join('') + '\n';
      } else if (blockData.type === 'heading_1' && blockData.heading_1?.rich_text) {
        content += '# ' + blockData.heading_1.rich_text.map((t: any) => t.plain_text).join('') + '\n';
      } else if (blockData.type === 'heading_2' && blockData.heading_2?.rich_text) {
        content += '## ' + blockData.heading_2.rich_text.map((t: any) => t.plain_text).join('') + '\n';
      } else if (blockData.type === 'heading_3' && blockData.heading_3?.rich_text) {
        content += '### ' + blockData.heading_3.rich_text.map((t: any) => t.plain_text).join('') + '\n';
      } else if (blockData.type === 'bulleted_list_item' && blockData.bulleted_list_item?.rich_text) {
        content += '• ' + blockData.bulleted_list_item.rich_text.map((t: any) => t.plain_text).join('') + '\n';
      } else if (blockData.type === 'numbered_list_item' && blockData.numbered_list_item?.rich_text) {
        content += '1. ' + blockData.numbered_list_item.rich_text.map((t: any) => t.plain_text).join('') + '\n';
      }
    }
    return content;
  } catch (error) {
    console.error('Error getting Notion page content:', error);
    return '';
  }
}

export async function listDatabases(): Promise<any[]> {
  try {
    const notion = await getNotionClient();
    const response = await notion.search({
      filter: { property: 'object', value: 'database' }
    });
    return response.results;
  } catch (error) {
    console.error('Error listing Notion databases:', error);
    return [];
  }
}

export async function listPages(): Promise<any[]> {
  try {
    const notion = await getNotionClient();
    const response = await notion.search({
      filter: { property: 'object', value: 'page' }
    });
    return response.results;
  } catch (error) {
    console.error('Error listing Notion pages:', error);
    return [];
  }
}
