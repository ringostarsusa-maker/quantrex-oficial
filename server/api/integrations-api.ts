import { Router, Response } from 'express';
import { getGoogleSheetsClient, isGoogleSheetsConnected } from '../services/google-sheets-client';
import { getGmailClient, isGmailConnected } from '../services/gmail-client';
import { getNotionClient, isNotionConnected } from '../services/notion-client';
import { getGoogleCalendarClient, isGoogleCalendarConnected } from '../services/google-calendar-client';
import { requireAuth, AuthenticatedRequest } from '../_core/authMiddleware';

const router = Router();

router.post('/sheets/save-trade', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { spreadsheetId, sheetName, tradeData } = req.body;

    if (!spreadsheetId) {
      return res.status(400).json({ 
        success: false, 
        error: 'spreadsheetId is required' 
      });
    }

    if (!tradeData) {
      return res.status(400).json({ 
        success: false, 
        error: 'tradeData is required' 
      });
    }

    const sheets = await getGoogleSheetsClient();
    
    const values = Array.isArray(tradeData) ? tradeData : [Object.values(tradeData)];
    
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: sheetName || 'Sheet1',
      valueInputOption: 'USER_ENTERED',
      insertDataOption: 'INSERT_ROWS',
      requestBody: {
        values
      }
    });

    return res.json({
      success: true,
      message: 'Trade data saved to Google Sheets',
      updatedRange: response.data.updates?.updatedRange,
      updatedRows: response.data.updates?.updatedRows
    });
  } catch (error) {
    console.error('Error saving trade to Google Sheets:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    if (errorMessage.includes('not connected') || errorMessage.includes('not configured')) {
      return res.status(503).json({
        success: false,
        error: 'Google Sheets integration not configured',
        message: errorMessage
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Failed to save trade data',
      message: errorMessage
    });
  }
});

router.post('/gmail/send-alert', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { to, subject, body, html } = req.body;

    if (!to) {
      return res.status(400).json({ 
        success: false, 
        error: 'to (recipient email) is required' 
      });
    }

    if (!subject) {
      return res.status(400).json({ 
        success: false, 
        error: 'subject is required' 
      });
    }

    if (!body && !html) {
      return res.status(400).json({ 
        success: false, 
        error: 'body or html content is required' 
      });
    }

    const gmail = await getGmailClient();
    
    const emailContent = html 
      ? `Content-Type: text/html; charset="UTF-8"\nMIME-Version: 1.0\nTo: ${to}\nSubject: ${subject}\n\n${html}`
      : `To: ${to}\nSubject: ${subject}\n\n${body}`;
    
    const encodedMessage = Buffer.from(emailContent)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const response = await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedMessage
      }
    });

    return res.json({
      success: true,
      message: 'Email alert sent successfully',
      messageId: response.data.id
    });
  } catch (error) {
    console.error('Error sending Gmail alert:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    if (errorMessage.includes('not connected') || errorMessage.includes('not configured')) {
      return res.status(503).json({
        success: false,
        error: 'Gmail integration not configured',
        message: errorMessage
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Failed to send email alert',
      message: errorMessage
    });
  }
});

router.post('/notion/create-entry', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { databaseId, properties } = req.body;

    if (!databaseId) {
      return res.status(400).json({ 
        success: false, 
        error: 'databaseId is required' 
      });
    }

    if (!properties || typeof properties !== 'object') {
      return res.status(400).json({ 
        success: false, 
        error: 'properties object is required' 
      });
    }

    const notion = await getNotionClient();
    
    const response = await notion.pages.create({
      parent: { database_id: databaseId },
      properties
    });

    return res.json({
      success: true,
      message: 'Entry created in Notion database',
      pageId: response.id,
      url: (response as any).url
    });
  } catch (error) {
    console.error('Error creating Notion entry:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    if (errorMessage.includes('not connected') || errorMessage.includes('not configured')) {
      return res.status(503).json({
        success: false,
        error: 'Notion integration not configured',
        message: errorMessage
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Failed to create Notion entry',
      message: errorMessage
    });
  }
});

router.post('/calendar/add-event', requireAuth, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { calendarId, summary, description, startTime, endTime, location, attendees } = req.body;

    if (!summary) {
      return res.status(400).json({ 
        success: false, 
        error: 'summary (event title) is required' 
      });
    }

    if (!startTime) {
      return res.status(400).json({ 
        success: false, 
        error: 'startTime is required' 
      });
    }

    if (!endTime) {
      return res.status(400).json({ 
        success: false, 
        error: 'endTime is required' 
      });
    }

    const calendar = await getGoogleCalendarClient();
    
    const event: any = {
      summary,
      description: description || '',
      start: {
        dateTime: startTime,
        timeZone: 'America/Sao_Paulo'
      },
      end: {
        dateTime: endTime,
        timeZone: 'America/Sao_Paulo'
      }
    };

    if (location) {
      event.location = location;
    }

    if (attendees && Array.isArray(attendees)) {
      event.attendees = attendees.map((email: string) => ({ email }));
    }

    const response = await calendar.events.insert({
      calendarId: calendarId || 'primary',
      requestBody: event
    });

    return res.json({
      success: true,
      message: 'Event added to Google Calendar',
      eventId: response.data.id,
      htmlLink: response.data.htmlLink
    });
  } catch (error) {
    console.error('Error adding calendar event:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    if (errorMessage.includes('not connected') || errorMessage.includes('not configured')) {
      return res.status(503).json({
        success: false,
        error: 'Google Calendar integration not configured',
        message: errorMessage
      });
    }
    
    return res.status(500).json({
      success: false,
      error: 'Failed to add calendar event',
      message: errorMessage
    });
  }
});

router.get('/status', requireAuth, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const [sheets, gmail, notion, calendar] = await Promise.all([
      isGoogleSheetsConnected(),
      isGmailConnected(),
      isNotionConnected(),
      isGoogleCalendarConnected()
    ]);

    return res.json({
      success: true,
      integrations: {
        googleSheets: { connected: sheets },
        gmail: { connected: gmail },
        notion: { connected: notion },
        googleCalendar: { connected: calendar }
      }
    });
  } catch (error) {
    console.error('Error checking integration status:', error);
    return res.json({
      success: true,
      integrations: {
        googleSheets: { connected: false },
        gmail: { connected: false },
        notion: { connected: false },
        googleCalendar: { connected: false }
      }
    });
  }
});

export default router;
