import React from 'react';
import { Event } from '../types';
import { generateGoogleCalendarUrl } from '../utils/calendar';

interface EventCardProps {
    event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
    const eventDate = new Date(event.date);
    const day = eventDate.toLocaleDateString('en-US', { day: '2-digit', timeZone: 'UTC' });
    const month = eventDate.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });

    const handleAddToCalendar = (e: React.MouseEvent) => {
        e.stopPropagation(); // Stop the click from bubbling up to the parent <Link>
        e.preventDefault(); // Prevent the default link behavior
        const url = generateGoogleCalendarUrl(event);
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
            <div className="p-6 flex-grow">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">{event.location}</p>
                        <h3 className="mt-2 text-xl font-bold text-gray-900">{event.title}</h3>
                    </div>
                    <div className="ml-4 flex-shrink-0 text-center bg-gray-100 p-3 rounded-md">
                        <p className="text-2xl font-bold text-primary">{day}</p>
                        <p className="text-md font-medium text-gray-600">{month.toUpperCase()}</p>
                    </div>
                </div>
                <p className="mt-4 text-gray-600 text-sm line-clamp-3">
                    {event.description}
                </p>
            </div>
            <div className="p-4 bg-gray-50 flex justify-end items-center">
                <button
                    onClick={handleAddToCalendar}
                    className="p-2 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors"
                    title="Add to Calendar"
                    aria-label={`Add ${event.title} to calendar`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default EventCard;