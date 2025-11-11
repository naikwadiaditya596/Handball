import React from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../hooks/useEvents';
import EventCard from '../components/EventCard';
import { FullScreenLoader } from '../components/Spinner';

const CompetitionsPage: React.FC = () => {
    const { events, isLoading, error } = useEvents();

    if (isLoading) {
        return <FullScreenLoader />;
    }

    if (error) {
        return (
            <div className="text-center p-10">
                <h2 className="text-2xl font-bold text-red-600">Failed to load events</h2>
                <p className="text-gray-600 mt-2">{error}</p>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-[calc(100vh-128px)]">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Competitions & Events
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                       Explore all the upcoming and recent handball events organized by the association.
                    </p>
                </div>
                
                {events.length === 0 ? (
                    <div className="text-center py-16">
                        <h3 className="text-xl font-semibold text-gray-700">No Events Found</h3>
                        <p className="mt-2 text-gray-500">There are currently no events scheduled. Please check back later!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {events.map(event => (
                            <Link to={`/competitions/${event.id}`} key={event.id} className="block transform hover:-translate-y-1 transition-transform duration-300">
                                <EventCard event={event} />
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CompetitionsPage;
