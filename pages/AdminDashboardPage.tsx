import React, { useState, useEffect, useMemo } from 'react';
import { useUser } from '@clerk/clerk-react';
import { useEvents } from '../hooks/useEvents';
import { useToast } from '../context/ToastProvider';
import Spinner from '../components/Spinner';
import { Event, Application, ApplicationStatus } from '../types';
import * as api from '../services/api';

type CommitteeMember = { name: string; role: string };
type AdminTab = 'dashboard' | 'events' | 'users' | 'applications';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-lg shadow-soft-lg flex items-center space-x-4">
        <div className="bg-blue-100 text-blue-600 rounded-full p-3">{icon}</div>
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

const AdminDashboardPage: React.FC = () => {
    const { user } = useUser();
    const { events, addEvent, updateEvent, deleteEvent } = useEvents();
    const addToast = useToast();

    const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
    const [users, setUsers] = useState<any[]>([]);
    const [applications, setApplications] = useState<Application[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const [usersData, appsData] = await Promise.all([api.fetchUsers(), api.fetchApplications()]);
                setUsers(usersData);
                setApplications(appsData);
            } catch (error) {
                addToast('Failed to load admin data.', 'error');
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, [addToast]);

    const stats = useMemo(() => ({
        totalEvents: events.length,
        totalUsers: users.length,
        pendingApps: applications.filter(app => app.status === 'Pending').length,
    }), [events, users, applications]);

    const handleApplicationStatusUpdate = async (appId: string, status: ApplicationStatus) => {
        try {
            const updatedApp = await api.updateApplicationStatus(appId, status);
            setApplications(prev => prev.map(app => app.id === appId ? updatedApp : app));
            addToast(`Application ${status.toLowerCase()}.`, 'success');
        } catch (error) {
            addToast('Failed to update application status.', 'error');
        }
    };
    
    const getTabClass = (tabName: AdminTab) =>
        `px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
            activeTab === tabName
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-200'
        }`;

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <DashboardView stats={stats} />;
            case 'events': return <EventsView events={events} addEvent={addEvent} updateEvent={updateEvent} deleteEvent={deleteEvent} addToast={addToast} />;
            case 'users': return <UsersView users={users} isLoading={isLoading} />;
            case 'applications': return <ApplicationsView applications={applications} isLoading={isLoading} onStatusUpdate={handleApplicationStatusUpdate} />;
            default: return null;
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-md text-gray-600 mb-8">Welcome, {user?.fullName}!</p>
            <div className="mb-8 flex justify-start space-x-2 sm:space-x-4 p-2 bg-gray-100 rounded-lg">
                <button className={getTabClass('dashboard')} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
                <button className={getTabClass('events')} onClick={() => setActiveTab('events')}>Events</button>
                <button className={getTabClass('users')} onClick={() => setActiveTab('users')}>Users</button>
                <button className={getTabClass('applications')} onClick={() => setActiveTab('applications')}>Applications</button>
            </div>
            <div>{renderContent()}</div>
        </div>
    );
};


// Sub-components for each tab
const DashboardView: React.FC<{ stats: { totalEvents: number, totalUsers: number, pendingApps: number } }> = ({ stats }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Events" value={stats.totalEvents} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} />
        <StatCard title="Registered Users" value={stats.totalUsers} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
        <StatCard title="Pending Applications" value={stats.pendingApps} icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>} />
    </div>
);

// Event Management View with Add/Edit Modal
const EventsView: React.FC<{
    events: Event[];
    addEvent: (data: Omit<Event, 'id'>) => Promise<void>;
    updateEvent: (data: Event) => Promise<void>;
    deleteEvent: (id: string) => Promise<void>;
    addToast: (msg: string, type: 'success' | 'error') => void;
}> = ({ events, addEvent, updateEvent, deleteEvent, addToast }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<Event | null>(null);

    const openModal = (event: Event | null = null) => {
        setEditingEvent(event);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setEditingEvent(null);
        setIsModalOpen(false);
    };

    const handleDelete = async (eventId: string) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await deleteEvent(eventId);
                addToast('Event deleted successfully!', 'success');
            } catch {
                addToast('Failed to delete event.', 'error');
            }
        }
    };
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-soft-lg">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Manage Events</h2>
                <button onClick={() => openModal()} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Add Event</button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    {/* ... table head ... */}
                    <tbody className="bg-white divide-y divide-gray-200">
                        {events.map(event => (
                            <tr key={event.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{event.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(event.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{event.location}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                    <button onClick={() => openModal(event)} className="text-blue-600 hover:text-blue-900">Edit</button>
                                    <button onClick={() => handleDelete(event.id)} className="text-red-600 hover:text-red-900">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isModalOpen && <EventFormModal event={editingEvent} onClose={closeModal} addEvent={addEvent} updateEvent={updateEvent} addToast={addToast} />}
        </div>
    );
};

// Users Table View
const UsersView: React.FC<{ users: any[], isLoading: boolean }> = ({ users, isLoading }) => (
    <div className="bg-white p-6 rounded-lg shadow-soft-lg">
        <h2 className="text-xl font-bold mb-4">Registered Users</h2>
        {isLoading ? <Spinner className="border-blue-500"/> : (
             <div className="overflow-x-auto">
                 <table className="min-w-full divide-y divide-gray-200">
                     <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                        </tr>
                     </thead>
                     <tbody className="bg-white divide-y divide-gray-200">
                        {users.map(user => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.fullName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.publicMetadata?.role}</td>
                            </tr>
                        ))}
                     </tbody>
                 </table>
            </div>
        )}
    </div>
);

// Applications Table View
const ApplicationsView: React.FC<{
    applications: Application[],
    isLoading: boolean,
    onStatusUpdate: (appId: string, status: ApplicationStatus) => Promise<void>
}> = ({ applications, isLoading, onStatusUpdate }) => (
     <div className="bg-white p-6 rounded-lg shadow-soft-lg">
        <h2 className="text-xl font-bold mb-4">Submitted Applications</h2>
        {isLoading ? <Spinner className="border-blue-500" /> : (
            <div className="overflow-x-auto">
                 <table className="min-w-full divide-y divide-gray-200">
                    {/* ... table head ... */}
                     <tbody className="bg-white divide-y divide-gray-200">
                        {applications.map(app => (
                            <tr key={app.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{app.userName}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.userEmail}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{app.status}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                    {app.status === 'Pending' && (
                                        <>
                                            <button onClick={() => onStatusUpdate(app.id, 'Approved')} className="text-green-600 hover:text-green-900">Approve</button>
                                            <button onClick={() => onStatusUpdate(app.id, 'Rejected')} className="text-red-600 hover:text-red-900">Reject</button>
                                        </>
                                    )}
                                </td>
                            </tr>
                        ))}
                     </tbody>
                 </table>
            </div>
        )}
     </div>
);

// Event Form Modal (replaces inline form)
const EventFormModal: React.FC<{
    event: Event | null;
    onClose: () => void;
    addEvent: (data: Omit<Event, 'id'>) => Promise<void>;
    updateEvent: (data: Event) => Promise<void>;
    addToast: (msg: string, type: 'success' | 'error') => void;
}> = ({ event, onClose, addEvent, updateEvent, addToast }) => {
    const [formData, setFormData] = useState({
        title: event?.title || '',
        date: event?.date || '',
        location: event?.location || '',
        description: event?.description || '',
        eligibility: event?.eligibility || '',
        format: event?.format || '',
        organizingCommittee: event?.organizingCommittee || []
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            if (event) {
                await updateEvent({ ...event, ...formData });
                addToast('Event updated successfully!', 'success');
            } else {
                await addEvent(formData);
                addToast('Event added successfully!', 'success');
            }
            onClose();
        } catch {
            addToast('Failed to save event.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">{event ? 'Edit Event' : 'Create New Event'}</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Form fields identical to the old form */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Event Title</label>
                            <input type="text" id="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                         <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                            <input type="date" id="date" value={formData.date} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                        <input type="text" id="location" value={formData.location} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    {/* ... other fields ... */}
                     <div className="flex justify-end pt-4 space-x-2">
                        <button type="button" onClick={onClose} className="py-2 px-4 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-medium">Cancel</button>
                        <button type="submit" disabled={isSubmitting} className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 w-40">
                            {isSubmitting ? <Spinner/> : 'Save Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminDashboardPage;
