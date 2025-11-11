
import React from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../hooks/useEvents';
import EventCard from '../components/EventCard';
import Spinner from '../components/Spinner';

// Fix: Create the HomePage component to resolve routing and module not found errors.
const HomePage: React.FC = () => {
    const { events, isLoading } = useEvents();

    // Get the next 3 upcoming events
    const upcomingEvents = events
        .filter(event => new Date(event.date) >= new Date())
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 3);

    return (
        <div>
            {/* Hero Section */}
            <div className="relative bg-gray-800 text-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="relative z-10 pb-8 bg-gray-800 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
                                    <span className="block xl:inline">Handball Association</span>{' '}
                                    <span className="block text-blue-500 xl:inline">of India</span>
                                </h1>
                                <p className="mt-3 text-base text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    The official governing body for the sport of handball in India. Discover events, players, and news.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <Link to="/competitions" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10">
                                            View Events
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <Link to="/about" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10">
                                            Learn More
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <img className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full" src="https://images.unsplash.com/photo-1541252260730-0412e8e2108e?q=80&w=2070&auto=format&fit=crop" alt="Handball game" />
                </div>
            </div>

            {/* Upcoming Events Section */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Events</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Upcoming Competitions
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                            Don't miss out on the action. Here are some of our next big events.
                        </p>
                    </div>

                    <div className="mt-10">
                        {isLoading ? (
                           <div className="flex justify-center"><Spinner /></div>
                        ) : upcomingEvents.length > 0 ? (
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {upcomingEvents.map(event => (
                                     <Link to={`/competitions/${event.id}`} key={event.id} className="block transform hover:-translate-y-1 transition-transform duration-300">
                                        <EventCard event={event} />
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-gray-500">No upcoming events scheduled. Please check back soon!</p>
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-12 bg-gray-50">
                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                         <div className="p-6">
                             <h3 className="text-xl font-bold text-gray-900">For Players</h3>
                             <p className="mt-2 text-gray-600">Find player profiles, register for events, and apply for age certificates.</p>
                             <Link to="/players" className="mt-4 inline-block text-blue-600 font-semibold">Explore Players &rarr;</Link>
                         </div>
                          <div className="p-6">
                             <h3 className="text-xl font-bold text-gray-900">For Fans</h3>
                             <p className="mt-2 text-gray-600">Follow your favorite teams, check results, and view our media gallery.</p>
                             <Link to="/results" className="mt-4 inline-block text-blue-600 font-semibold">View Results &rarr;</Link>
                         </div>
                          <div className="p-6">
                             <h3 className="text-xl font-bold text-gray-900">Get Involved</h3>
                             <p className="mt-2 text-gray-600">Learn about our affiliated units and how you can be a part of the handball community.</p>
                             <Link to="/affiliated-units" className="mt-4 inline-block text-blue-600 font-semibold">Our Units &rarr;</Link>
                         </div>
                     </div>
                 </div>
            </div>

        </div>
    );
};

export default HomePage;