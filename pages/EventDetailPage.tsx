
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useEvents } from '../hooks/useEvents';
import { FullScreenLoader } from '../components/Spinner';
import { generateGoogleCalendarUrl } from '../utils/calendar';
import { SignedIn, useUser } from '@clerk/clerk-react';
import { useToast } from '../context/ToastProvider';
import * as api from '../services/api';

const EventDetailPage: React.FC = () => {
    const { eventId } = useParams<{ eventId: string }>();
    const { events, isLoading, error } = useEvents();
    const { user } = useUser();
    const addToast = useToast();
    const [isRegistering, setIsRegistering] = useState(false);

    if (isLoading) {
        return <FullScreenLoader />;
    }

    if (error) {
        return <div className="text-center p-10 text-red-600">{error}</div>;
    }

    const event = events.find(e => e.id === eventId);

    if (!event) {
        return (
            <div className="text-center p-20">
                <h2 className="text-3xl font-bold text-gray-800">Event Not Found</h2>
                <p className="mt-4 text-gray-600">The event you are looking for does not exist.</p>
                <Link to="/competitions" className="mt-8 inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700">
                    Back to Competitions
                </Link>
            </div>
        );
    }
    
    const eventDate = new Date(event.date);
    const formattedDate = eventDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    });

    const handleAddToCalendar = () => {
        const url = generateGoogleCalendarUrl(event);
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    const handleRegister = async () => {
        if (!user || !event) return;
        setIsRegistering(true);
        try {
            const result = await api.registerForEvent(user.id, event.id);
            if (result.success) {
                addToast(result.message, 'success');
            } else {
                addToast(result.message, 'info');
            }
        } catch {
            addToast('Registration failed. Please try again.', 'error');
        } finally {
            setIsRegistering(false);
        }
    };

    return (
        <div className="bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                 <Link to="/competitions" className="text-blue-600 hover:text-blue-800 font-medium mb-4 inline-block">
                    &larr; Back to all competitions
                </Link>
                <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                    <div className="p-8">
                        <p className="text-base text-blue-600 font-semibold tracking-wide uppercase">{event.location}</p>
                        <h1 className="mt-2 text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">{event.title}</h1>
                        <div className="mt-6 flex items-center">
                            <div className="flex-shrink-0">
                                <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </div>
                            <p className="ml-3 text-lg font-medium text-gray-700">{formattedDate}</p>
                        </div>
                    </div>
                    <div className="px-8 py-6 border-t border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-800">Event Details</h2>
                        <p className="mt-4 text-gray-600 whitespace-pre-wrap">{event.description}</p>
                         <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h3 className="font-semibold text-gray-700">Eligibility</h3>
                                <p className="text-gray-600">{event.eligibility}</p>
                            </div>
                             <div>
                                <h3 className="font-semibold text-gray-700">Format</h3>
                                <p className="text-gray-600">{event.format}</p>
                            </div>
                        </div>
                    </div>
                    {event.organizingCommittee && event.organizingCommittee.length > 0 && (
                        <div className="px-8 py-6 border-t border-gray-200">
                             <h2 className="text-2xl font-bold text-gray-800">Organizing Committee</h2>
                             <ul className="mt-4 space-y-2">
                                {event.organizingCommittee.map(member => (
                                    <li key={member.name}>
                                        <span className="font-semibold">{member.name}</span> - <span className="text-gray-600">{member.role}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <div className="p-6 bg-gray-50 flex flex-col sm:flex-row justify-end space-y-4 sm:space-y-0 sm:space-x-4">
                        <button
                            onClick={handleAddToCalendar}
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
                        >
                            Add to Google Calendar
                        </button>
                         <SignedIn>
                            <button
                                onClick={handleRegister}
                                disabled={isRegistering}
                                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:bg-blue-300"
                            >
                                {isRegistering ? 'Registering...' : 'Register for this Event'}
                            </button>
                        </SignedIn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailPage;
