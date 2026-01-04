/**
 * Gmail Integration
 * Sends confirmation emails to users
 */

export interface EmailData {
  to: string;
  subject: string;
  body: string;
  html?: string;
}

/**
 * Send confirmation email via Gmail
 * Uses MCP Gmail connector via backend
 */
export async function sendConfirmationEmail(data: EmailData): Promise<boolean> {
  try {
    const response = await fetch('/api/integrations/gmail/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      console.error('Email sending failed:', response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

/**
 * Generate HTML email template
 */
export function generateConfirmationEmailHTML(name: string, demoDate?: string): string {
  const demoInfo = demoDate ? `<p>Sua demonstração está agendada para: <strong>${demoDate}</strong></p>` : '';
  
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #00d4ff 0%, #d4af37 100%); color: white; padding: 20px; border-radius: 8px; }
          .content { padding: 20px; background: #f9f9f9; border-radius: 8px; margin-top: 20px; }
          .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
          .btn { display: inline-block; background: #00d4ff; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; margin-top: 15px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Bem-vindo à Quantrex! 🚀</h1>
          </div>
          <div class="content">
            <p>Olá <strong>${name}</strong>,</p>
            <p>Obrigado por se interessar na Quantrex! Recebemos sua solicitação e estamos preparando uma demonstração exclusiva para você.</p>
            ${demoInfo}
            <p>Nossa equipe entrará em contato em breve com mais detalhes.</p>
            <a href="https://quantrex.com/dashboard" class="btn">Acessar Dashboard</a>
          </div>
          <div class="footer">
            <p>© 2025 Quantrex LLC. Todos os direitos reservados.</p>
          </div>
        </div>
      </body>
    </html>
  `;
}
