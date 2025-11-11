
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Event } from '../types';
import * as api from '../services/api';

export interface EventContextData {
    events: Event[];
    isLoading: boolean;
    error: string | null;
    addEvent: (eventData: Omit<Event, 'id'>) => Promise<void>;
}

export const EventContext = createContext<EventContextData | undefined>(undefined);

export const EventProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [events, setEvents] = useState<Event[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadEvents = useCallback(async () => {
        try {
            setIsLoading(true);
            const fetchedEvents = await api.fetchEvents();
            setEvents(fetchedEvents);
            setError(null);
        } catch (err) {
            setError('Failed to fetch events.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadEvents();
    }, [loadEvents]);

    const addEvent = useCallback(async (eventData: Omit<Event, 'id'>) => {
        try {
            const newEvent = await api.addEvent(eventData);
            setEvents(prevEvents => [newEvent, ...prevEvents]);
        } catch (err) {
            console.error('Failed to add event:', err);
            throw err; // Re-throw to be caught in the component
        }
    }, []);

    return (
        <EventContext.Provider value={{ events, isLoading, error, addEvent }}>
            {children}
        </EventContext.Provider>
    );
};
