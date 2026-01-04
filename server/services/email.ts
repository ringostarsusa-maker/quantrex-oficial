import nodemailer from 'nodemailer';

// Configurar transporte do Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER || 'quantrexllc@gmail.com',
    pass: process.env.GMAIL_APP_PASSWORD || '',
  },
});

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Enviar email de confirmação de lead qualificado
 */
export async function sendLeadConfirmationEmail(
  leadEmail: string,
  leadName: string,
  leadScore: number,
  leadPriority: string
): Promise<void> {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .score-badge { display: inline-block; background: #00d4ff; color: white; padding: 10px 20px; border-radius: 20px; font-weight: bold; margin: 10px 0; }
          .priority-${leadPriority} { color: ${
    leadPriority === 'hot' ? '#ff3333' : leadPriority === 'high' ? '#ff9900' : '#0099cc'
  }; font-weight: bold; }
          .cta-button { display: inline-block; background: #00d4ff; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; font-weight: bold; }
          .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎉 Bem-vindo à Quantrex!</h1>
          </div>
          <div class="content">
            <p>Olá <strong>${leadName}</strong>,</p>
            
            <p>Obrigado por se qualificar conosco! Recebemos suas respostas e já começamos a analisar seu negócio.</p>
            
            <p><strong>Seu Score de Qualificação:</strong></p>
            <div class="score-badge">${leadScore}/100</div>
            
            <p><strong>Prioridade:</strong> <span class="priority-${leadPriority}">${leadPriority.toUpperCase()}</span></p>
            
            <p>Baseado nas suas respostas, identificamos oportunidades de automação que podem aumentar sua produtividade em até <strong>300%</strong>.</p>
            
            <p><strong>Próximos Passos:</strong></p>
            <ul>
              <li>Nossa equipe está revisando seu perfil</li>
              <li>Você receberá uma proposta personalizada em <strong>24 horas</strong></li>
              <li>Agende uma demonstração gratuita com Oliver, nosso assistente inteligente</li>
            </ul>
            
            <p style="text-align: center;">
              <a href="https://quantrexnow.com" class="cta-button">Acessar Dashboard</a>
            </p>
            
            <p>Enquanto isso, você pode conversar com <strong>Oliver</strong>, nosso assistente inteligente, que responde 24/7 e já conhece seu negócio.</p>
            
            <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
              <strong>Dúvidas?</strong> Responda este email ou clique no botão acima para falar com Oliver.
            </p>
          </div>
          <div class="footer">
            <p>© 2025 Quantrex LLC. Todos os direitos reservados.</p>
            <p>Você recebeu este email porque se qualificou no site da Quantrex.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  const mailOptions: EmailOptions = {
    to: leadEmail,
    subject: `🎉 Bem-vindo à Quantrex - Sua Qualificação foi Recebida!`,
    html,
    text: `Bem-vindo à Quantrex!\n\nObrigado por se qualificar conosco. Seu score de qualificação é ${leadScore}/100 (Prioridade: ${leadPriority}).\n\nVocê receberá uma proposta personalizada em 24 horas.\n\nAcesse: https://quantrexnow.com`,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('❌ Erro ao enviar email:', error);
    throw error;
  }
}

/**
 * Enviar email de notificação para admin quando novo lead chega
 */
export async function sendAdminNotificationEmail(
  leadName: string,
  leadEmail: string,
  leadScore: number,
  leadPriority: string,
  leadSegment: string
): Promise<void> {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1a1a1a; color: #00d4ff; padding: 20px; border-radius: 5px; }
          .content { background: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 5px; }
          .priority-hot { color: #ff3333; font-weight: bold; }
          .priority-high { color: #ff9900; font-weight: bold; }
          .priority-medium { color: #0099cc; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>🔔 Novo Lead Qualificado!</h2>
          </div>
          <div class="content">
            <p><strong>Nome:</strong> ${leadName}</p>
            <p><strong>Email:</strong> ${leadEmail}</p>
            <p><strong>Score:</strong> ${leadScore}/100</p>
            <p><strong>Prioridade:</strong> <span class="priority-${leadPriority}">${leadPriority.toUpperCase()}</span></p>
            <p><strong>Segmento:</strong> ${leadSegment}</p>
          </div>
        </div>
      </body>
    </html>
  `;

  const mailOptions: EmailOptions = {
    to: process.env.GMAIL_USER || 'quantrexllc@gmail.com',
    subject: `🔔 Novo Lead: ${leadName} (${leadPriority.toUpperCase()})`,
    html,
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('❌ Erro ao enviar email de notificação:', error);
  }
}

/**
 * Enviar email de confirmação de pagamento
 */
export async function sendPaymentConfirmationEmail(
  recipientEmail: string,
  recipientName: string,
  invoiceId: string,
  amount: number,
  currency: string,
  planName: string,
  planDescription: string,
  nextBillingDate: Date,
  invoiceUrl?: string
) {
  try {
    const formattedAmount = (amount / 100).toLocaleString('pt-BR', {
      style: 'currency',
      currency: currency.toUpperCase(),
    });

    const nextBillingFormatted = nextBillingDate.toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .invoice-details { background: white; padding: 20px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #667eea; }
          .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .detail-row:last-child { border-bottom: none; }
          .detail-label { font-weight: 600; color: #666; }
          .detail-value { color: #333; }
          .amount { font-size: 24px; font-weight: bold; color: #667eea; }
          .plan-info { background: #f0f4ff; padding: 15px; border-radius: 6px; margin: 20px 0; }
          .plan-name { font-weight: 600; font-size: 16px; color: #333; }
          .plan-description { color: #666; font-size: 14px; margin-top: 5px; }
          .next-billing { background: #fff3cd; padding: 15px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #ffc107; }
          .next-billing-label { font-weight: 600; color: #856404; }
          .next-billing-date { color: #333; font-size: 16px; margin-top: 5px; }
          .cta-button { display: inline-block; background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; font-weight: 600; }
          .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
          .support-link { color: #667eea; text-decoration: none; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✓ Pagamento Confirmado</h1>
          </div>
          <div class="content">
            <p>Olá <strong>${recipientName}</strong>,</p>
            
            <p>Seu pagamento foi processado com sucesso! Aqui estão os detalhes da sua transação:</p>
            
            <div class="invoice-details">
              <div class="detail-row">
                <span class="detail-label">ID da Fatura:</span>
                <span class="detail-value">${invoiceId}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Valor Pago:</span>
                <span class="detail-value amount">${formattedAmount}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Data:</span>
                <span class="detail-value">${new Date().toLocaleDateString('pt-BR')}</span>
              </div>
            </div>
            
            <div class="plan-info">
              <div class="plan-name">📦 ${planName}</div>
              <div class="plan-description">${planDescription}</div>
            </div>
            
            <div class="next-billing">
              <div class="next-billing-label">Próxima Cobrança:</div>
              <div class="next-billing-date">${nextBillingFormatted}</div>
            </div>
            
            <p>Seu plano está agora ativo e você pode começar a usar todos os recursos imediatamente.</p>
            
            ${invoiceUrl ? `<p><a href="${invoiceUrl}" class="cta-button">Ver Fatura Completa</a></p>` : ''}
            
            <p>Se você tiver alguma dúvida ou precisar de ajuda, não hesite em <a href="mailto:support@quantrex.com" class="support-link">entrar em contato conosco</a>.</p>
            
            <p>Obrigado por escolher a Quantrex!</p>
            
            <p>
              Atenciosamente,<br>
              <strong>Equipe Quantrex</strong>
            </p>
          </div>
          <div class="footer">
            <p>© 2025 Quantrex. Todos os direitos reservados.</p>
            <p>Este é um email automático, por favor não responda.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const mailOptions: EmailOptions = {
      to: recipientEmail,
      subject: `✓ Pagamento Confirmado - Fatura #${invoiceId}`,
      html,
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Erro ao enviar email de confirmação:', errorMessage);
    return { success: false, error: errorMessage };
  }
}

/**
 * Enviar email de falha de pagamento
 */
export async function sendPaymentFailedEmail(
  recipientEmail: string,
  recipientName: string,
  planName: string,
  retryUrl: string
) {
  try {
    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
          .alert { background: #fff3cd; padding: 15px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #ffc107; }
          .alert-title { font-weight: 600; color: #856404; }
          .cta-button { display: inline-block; background: #f5576c; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; font-weight: 600; }
          .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>⚠️ Falha no Pagamento</h1>
          </div>
          <div class="content">
            <p>Olá <strong>${recipientName}</strong>,</p>
            
            <div class="alert">
              <div class="alert-title">Seu pagamento não foi processado</div>
              <p>Não conseguimos processar seu pagamento para o plano <strong>${planName}</strong>. Isso pode acontecer por vários motivos, como:</p>
              <ul>
                <li>Cartão expirado ou inválido</li>
                <li>Fundos insuficientes</li>
                <li>Restrição do banco</li>
              </ul>
            </div>
            
            <p>Por favor, atualize seu método de pagamento para continuar usando o Quantrex sem interrupções.</p>
            
            <p><a href="${retryUrl}" class="cta-button">Tentar Novamente</a></p>
            
            <p>Se você precisar de ajuda, <a href="mailto:support@quantrex.com">entre em contato conosco</a>.</p>
            
            <p>
              Atenciosamente,<br>
              <strong>Equipe Quantrex</strong>
            </p>
          </div>
          <div class="footer">
            <p>© 2025 Quantrex. Todos os direitos reservados.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const mailOptions: EmailOptions = {
      to: recipientEmail,
      subject: `⚠️ Falha no Pagamento - ${planName}`,
      html,
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Erro ao enviar email de falha:', errorMessage);
    return { success: false, error: errorMessage };
  }
}

export default transporter;
