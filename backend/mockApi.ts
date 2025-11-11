import { User, Event } from '../types';
import { INITIAL_EVENTS } from '../constants';

// Mock database is now only for events
let events: Event[] = [...INITIAL_EVENTS];

const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const mockFetchEvents = async (): Promise<Event[]> => {
    await simulateDelay(300);
    return events;
};

export const mockAddEvent = async (eventData: Omit<Event, 'id'>): Promise<Event> => {
    await simulateDelay(500);
    const newEvent: Event = {
        id: String(Date.now()),
        ...eventData,
    };
    // Prepend new events so they appear at the top
    events.unshift(newEvent);
    return newEvent;
}
