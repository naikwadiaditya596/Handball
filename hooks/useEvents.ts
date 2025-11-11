
import { useContext } from 'react';
import { EventContext, EventContextData } from '../context/EventContext';

export const useEvents = (): EventContextData => {
    const context = useContext(EventContext);
    if (context === undefined) {
        throw new Error('useEvents must be used within an EventProvider');
    }
    return context;
};
