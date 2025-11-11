import { Event } from '../types';

/**
 * Generates a Google Calendar URL for a given event.
 * @param event The event object.
 * @returns A string URL to create a new Google Calendar event.
 */
export const generateGoogleCalendarUrl = (event: Event): string => {
    // Dates need to be in YYYYMMDD format without hyphens for all-day events.
    const startDate = event.date.replace(/-/g, '');
    
    // For an all-day event in Google Calendar, the end date must be the day AFTER the start date.
    const endDateObj = new Date(event.date);
    endDateObj.setUTCDate(endDateObj.getUTCDate() + 1);
    const endDate = endDateObj.toISOString().slice(0, 10).replace(/-/g, '');

    const baseUrl = 'https://www.google.com/calendar/render?action=TEMPLATE';
    
    const params = new URLSearchParams({
        text: event.title,
        dates: `${startDate}/${endDate}`,
        details: event.description,
        location: event.location,
    });

    return `${baseUrl}&${params.toString()}`;
};
