
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Event } from '../types';
import * as api from '../services/api';
import { useNotifications } from '../hooks/useNotifications';

export interface EventContextData {
    events: Event[];
    isLoading: boolean;
    error: string | null;
    addEvent: (eventData: Omit<Event, 'id'>) => Promise<void>;
    updateEvent: (eventData: Event) => Promise<void>;
    deleteEvent: (eventId: string) => Promise<void>;
}

export const EventContext = createContext<EventContextData | undefined>(undefined);

export const EventProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [events, setEvents] = useState<Event[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { isSignedIn } = useUser();
    const { addNotification } = useNotifications();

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

    // Polling for real-time event updates
    useEffect(() => {
        if (!isSignedIn || isLoading) {
            return;
        }

        const intervalId = setInterval(async () => {
            try {
                const latestEvents = await api.fetchEvents();
                // Check for new events by comparing lengths and then IDs.
                if (latestEvents.length > events.length) {
                    const existingEventIds = new Set(events.map(e => e.id));
                    const newEvents = latestEvents.filter(event => !existingEventIds.has(event.id));

                    newEvents.forEach(newEvent => {
                        addNotification({
                            id: newEvent.id,
                            message: `New competition added: ${newEvent.title}`,
                            link: `/competitions/${newEvent.id}`,
                        });
                    });
                    setEvents(latestEvents); // Update state with the latest events list
                }
            } catch (err) {
                console.error("Polling for new events failed:", err);
            }
        }, 10000); // Poll every 10 seconds

        return () => clearInterval(intervalId);
    }, [isSignedIn, isLoading, events, addNotification]);

    const addEvent = useCallback(async (eventData: Omit<Event, 'id'>) => {
        try {
            const newEvent = await api.addEvent(eventData);
            setEvents(prevEvents => [newEvent, ...prevEvents]);
        } catch (err) {
            console.error('Failed to add event:', err);
            throw err; // Re-throw to be caught in the component
        }
    }, []);

    const updateEvent = useCallback(async (eventData: Event) => {
        try {
            const updatedEvent = await api.updateEvent(eventData);
            setEvents(prevEvents => prevEvents.map(event => event.id === updatedEvent.id ? updatedEvent : event));
        } catch (err) {
            console.error('Failed to update event:', err);
            throw err;
        }
    }, []);

    const deleteEvent = useCallback(async (eventId: string) => {
        try {
            await api.deleteEvent(eventId);
            setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
        } catch (err) {
            console.error('Failed to delete event:', err);
            throw err;
        }
    }, []);


    return (
        <EventContext.Provider value={{ events, isLoading, error, addEvent, updateEvent, deleteEvent }}>
            {children}
        </EventContext.Provider>
    );
};