/**
 * Google Calendar Integration
 * Creates events for scheduled demonstrations
 */

export interface CalendarEvent {
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  attendeeEmail: string;
  location?: string;
}

/**
 * Create event in Google Calendar
 * Uses MCP Google Calendar connector via backend
 */
export async function createCalendarEvent(event: CalendarEvent): Promise<boolean> {
  try {
    const response = await fetch('/api/integrations/calendar/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: event.title,
        description: event.description,
        startTime: event.startTime.toISOString(),
        endTime: event.endTime.toISOString(),
        attendeeEmail: event.attendeeEmail,
        location: event.location || 'Online - Zoom/Meet',
      }),
    });

    if (!response.ok) {
      console.error('Calendar event creation failed:', response.statusText);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error creating calendar event:', error);
    return false;
  }
}

/**
 * Generate calendar event for demo
 */
export function generateDemoEvent(
  name: string,
  email: string,
  demoDate: Date,
  durationMinutes: number = 30
): CalendarEvent {
  const endTime = new Date(demoDate);
  endTime.setMinutes(endTime.getMinutes() + durationMinutes);

  return {
    title: `Demonstração Quantrex - ${name}`,
    description: `Demonstração exclusiva da plataforma Quantrex para ${name}.\n\nLink: https://meet.google.com/quantrex-demo\n\nAguardamos você!`,
    startTime: demoDate,
    endTime: endTime,
    attendeeEmail: email,
    location: 'Online - Google Meet',
  };
}
