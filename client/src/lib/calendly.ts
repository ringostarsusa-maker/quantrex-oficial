/**
 * Calendly Integration
 * Embeds Calendly scheduling widget
 */

export interface CalendlyConfig {
  url: string;
  prefillEmail?: string;
  prefillName?: string;
  prefillEventType?: string;
}

/**
 * Open Calendly scheduling widget
 */
export function openCalendlyWidget(config: CalendlyConfig): void {
  if (typeof window === 'undefined') return;

  // Load Calendly script if not already loaded
  if (!(window as any).Calendly) {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);
  }

  // Open Calendly popup
  const calendlyConfig: any = {
    url: config.url,
    prefill: {},
  };

  if (config.prefillEmail) {
    calendlyConfig.prefill.email = config.prefillEmail;
  }
  if (config.prefillName) {
    calendlyConfig.prefill.name = config.prefillName;
  }
  if (config.prefillEventType) {
    calendlyConfig.prefill.customAnswers = {
      a1: config.prefillEventType,
    };
  }

  (window as any).Calendly?.showPopupWidget(calendlyConfig);
}

/**
 * Embed Calendly inline widget
 */
export function embedCalendlyWidget(
  containerId: string,
  config: CalendlyConfig
): void {
  if (typeof window === 'undefined') return;

  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Container with ID ${containerId} not found`);
    return;
  }

  // Load Calendly script if not already loaded
  if (!(window as any).Calendly) {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => {
      renderCalendlyWidget(containerId, config);
    };
    document.body.appendChild(script);
  } else {
    renderCalendlyWidget(containerId, config);
  }
}

function renderCalendlyWidget(containerId: string, config: CalendlyConfig): void {
  const calendlyConfig: any = {
    url: config.url,
    prefill: {},
  };

  if (config.prefillEmail) {
    calendlyConfig.prefill.email = config.prefillEmail;
  }
  if (config.prefillName) {
    calendlyConfig.prefill.name = config.prefillName;
  }

  (window as any).Calendly?.initInlineWidget({
    url: config.url,
    parentElement: document.getElementById(containerId),
    prefill: calendlyConfig.prefill,
  });
}

/**
 * Get Calendly URL from environment
 */
export function getCalendlyUrl(): string {
  return process.env.VITE_CALENDLY_URL || 'https://calendly.com/quantrex';
}
