import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
import { FullScreenLoader } from '../components/Spinner';
import { useToast } from '../context/ToastProvider';
import Spinner from '../components/Spinner';
import { Event, Application, ApplicationStatus } from '../types';
import * as api from '../services/api';

const UserDashboardPage: React.FC = () => {
    const { isLoaded, isSignedIn, user } = useUser();
    const addToast = useToast();
    
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);

    const [registeredEvents, setRegisteredEvents] = useState<Event[]>([]);
    const [applications, setApplications] = useState<Application[]>([]);
    const [isLoadingData, setIsLoadingData] = useState(true);

    useEffect(() => {
        if (user) {
            setPhone(user.unsafeMetadata.phone as string || '');
            setAddress(user.unsafeMetadata.address as string || '');

            const fetchData = async () => {
                setIsLoadingData(true);
                try {
                    const [eventsData, appsData] = await Promise.all([
                        api.getUserRegistrations(user.id),
                        api.fetchUserApplications(user.id),
                    ]);
                    
                    const today = new Date();
                    today.setHours(0, 0, 0, 0); // Set to midnight to include today's events

                    const upcomingEvents = eventsData
                        .filter(event => {
                            const [year, month, day] = event.date.split('-').map(Number);
                            const eventDate = new Date(year, month - 1, day);
                            return eventDate >= today;
                        })
                        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

                    setRegisteredEvents(upcomingEvents);
                    setApplications(appsData);
                } catch (error) {
                    console.error("Failed to fetch dashboard data", error);
                    addToast('Could not load your data. Please refresh.', 'error');
                } finally {
                    setIsLoadingData(false);
                }
            };
            fetchData();
        }
    }, [user, addToast]);
    
    if (!isLoaded) {
        return <FullScreenLoader />;
    }

    if (!isSignedIn) {
        return null; 
    }

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        
        setIsUpdating(true);
        try {
            await user.update({
                unsafeMetadata: { ...user.unsafeMetadata, phone, address }
            });
            addToast('Profile updated successfully!', 'success');
        } catch (error) {
            console.error(error);
            addToast('Failed to update profile. Please try again.', 'error');
        } finally {
            setIsUpdating(false);
        }
    };

    const StatusBadge: React.FC<{ status: ApplicationStatus }> = ({ status }) => {
        const baseClasses = "px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full";
        const statusClasses = {
            Pending: "bg-yellow-100 text-yellow-800",
            Approved: "bg-green-100 text-green-800",
            Rejected: "bg-red-100 text-red-800",
        };
        return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile Card */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="bg-white rounded-lg shadow-soft-lg p-6">
                        <div className="text-center">
                            <img 
                                src={user.imageUrl} 
                                alt={`${user.fullName}'s profile`} 
                                className="w-24 h-24 rounded-full mx-auto border-4 border-blue-200"
                            />
                            <h1 className="mt-4 text-2xl font-bold text-gray-900">{user.fullName}</h1>
                            <p className="text-sm text-gray-500">{user.primaryEmailAddress?.emailAddress}</p>
                        </div>
                         <form onSubmit={handleProfileUpdate} className="space-y-4 mt-6">
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g., +91 1234567890" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                                <textarea id="address" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g., 123 Handball St, New Delhi" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                            </div>
                             <div className="flex justify-end">
                                <button type="submit" disabled={isUpdating} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300">
                                    {isUpdating ? <Spinner /> : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right Column: Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* My Upcoming Registered Events */}
                    <div className="bg-white rounded-lg shadow-soft-lg p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">My Upcoming Registered Events</h2>
                        {isLoadingData ? <Spinner className="border-blue-500" /> : registeredEvents.length > 0 ? (
                            <ul className="divide-y divide-gray-200">
                                {registeredEvents.map(event => (
                                    <li key={event.id} className="py-3 flex justify-between items-center">
                                        <div>
                                            <p className="text-md font-semibold text-gray-800">{event.title}</p>
                                            <p className="text-sm text-gray-500">{new Date(event.date).toLocaleDateString()}</p>
                                        </div>
                                        <Link to={`/competitions/${event.id}`} className="text-sm font-medium text-blue-600 hover:text-blue-800">View Event &rarr;</Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-gray-500">You have not registered for any upcoming events.</p>
                        )}
                    </div>
                    {/* My Applications */}
                    <div className="bg-white rounded-lg shadow-soft-lg p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">My Applications</h2>
                        {isLoadingData ? <Spinner className="border-blue-500" /> : applications.length > 0 ? (
                           <div className="overflow-x-auto">
                             <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {applications.map(app => (
                                        <tr key={app.id}>
                                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-800">{app.type}</td>
                                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{new Date(app.submittedDate).toLocaleDateString()}</td>
                                            <td className="px-4 py-3 whitespace-nowrap text-sm"><StatusBadge status={app.status} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                           </div>
                        ) : (
                             <p className="text-sm text-gray-500">You have no applications.</p>
                        )}
                         <div className="mt-4 text-right">
                             <Link to="/age-certificate" className="text-sm font-medium text-blue-600 hover:text-blue-800">Apply for Age Certificate &rarr;</Link>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboardPage;