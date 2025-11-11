import * as mockApi from '../backend/mockApi';
import { User, Event } from '../types';

// In a real app, this would make network requests.
// Here, we're just calling our mock API for events.

export const fetchEvents = (): Promise<Event[]> => {
    return mockApi.mockFetchEvents();
};

export const addEvent = (eventData: Omit<Event, 'id'>): Promise<Event> => {
    return mockApi.mockAddEvent(eventData);
};
