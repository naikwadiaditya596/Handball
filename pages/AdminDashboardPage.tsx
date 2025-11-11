import React, { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { useEvents } from '../hooks/useEvents';
import { useToast } from '../context/ToastProvider';
import Spinner from '../components/Spinner';
import { Event } from '../types';

type CommitteeMember = { name: string; role: string };

const AdminDashboardPage: React.FC = () => {
    const { user } = useUser();
    const { addEvent } = useEvents();
    const addToast = useToast();

    // Form state for all event fields
    const [eventTitle, setEventTitle] = useState('');
    const [eventDate, setEventDate] = useState('');
    const [eventLocation, setEventLocation] = useState('');
    const [eventDescription, setEventDescription] = useState('');
    const [eventEligibility, setEventEligibility] = useState('');
    const [eventFormat, setEventFormat] = useState('');
    
    // State for managing organizing committee
    const [committee, setCommittee] = useState<CommitteeMember[]>([]);
    const [memberName, setMemberName] = useState('');
    const [memberRole, setMemberRole] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!user) {
        return <div className="text-center p-10">Loading admin data...</div>;
    }

    const handleAddCommitteeMember = () => {
        if (memberName && memberRole) {
            setCommittee([...committee, { name: memberName, role: memberRole }]);
            setMemberName('');
            setMemberRole('');
        } else {
            addToast('Please provide both name and role for the committee member.', 'error');
        }
    };

    const handleRemoveCommitteeMember = (index: number) => {
        setCommittee(committee.filter((_, i) => i !== index));
    };

    const clearForm = () => {
        setEventTitle('');
        setEventDate('');
        setEventLocation('');
        setEventDescription('');
        setEventEligibility('');
        setEventFormat('');
        setCommittee([]);
    };

    const handleAddEvent = async (e: React.FormEvent) => {
        e.preventDefault();
        const eventData: Omit<Event, 'id'> = {
            title: eventTitle,
            date: eventDate,
            location: eventLocation,
            description: eventDescription,
            eligibility: eventEligibility,
            format: eventFormat,
            organizingCommittee: committee,
        };

        if (Object.values(eventData).some(val => val === '' || (Array.isArray(val) && val.length === 0))) {
             addToast('Please fill out all event fields.', 'error');
             return;
        }

        setIsSubmitting(true);
        try {
            await addEvent(eventData);
            addToast('Event added successfully!', 'success');
            clearForm();
        } catch (error) {
            addToast('Failed to add event.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-md text-gray-600 mb-8">Welcome, {user.fullName}!</p>

            <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create New Event</h2>
                <form onSubmit={handleAddEvent} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="eventTitle" className="block text-sm font-medium text-gray-700">Event Title</label>
                            <input type="text" id="eventTitle" value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                         <div>
                            <label htmlFor="eventDate" className="block text-sm font-medium text-gray-700">Date</label>
                            <input type="date" id="eventDate" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                            <label htmlFor="eventLocation" className="block text-sm font-medium text-gray-700">Location</label>
                            <input type="text" id="eventLocation" value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                         <div>
                            <label htmlFor="eventFormat" className="block text-sm font-medium text-gray-700">Format</label>
                            <input type="text" id="eventFormat" value={eventFormat} onChange={(e) => setEventFormat(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="eventDescription" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea id="eventDescription" value={eventDescription} onChange={(e) => setEventDescription(e.target.value)} rows={4} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>
                     <div>
                        <label htmlFor="eventEligibility" className="block text-sm font-medium text-gray-700">Eligibility</label>
                        <textarea id="eventEligibility" value={eventEligibility} onChange={(e) => setEventEligibility(e.target.value)} rows={3} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"></textarea>
                    </div>

                     {/* Organizing Committee Section */}
                    <div className="pt-4 border-t">
                        <h3 className="text-lg font-medium text-gray-800">Organizing Committee</h3>
                        {committee.length > 0 && (
                            <ul className="mt-2 space-y-2">
                                {committee.map((member, index) => (
                                    <li key={index} className="flex justify-between items-center bg-gray-100 p-2 rounded-md">
                                        <span><strong>{member.name}</strong> ({member.role})</span>
                                        <button type="button" onClick={() => handleRemoveCommitteeMember(index)} className="text-red-500 hover:text-red-700 font-semibold">Remove</button>
                                    </li>
                                ))}
                            </ul>
                        )}
                         <div className="flex items-end space-x-4 mt-4">
                            <div className="flex-grow">
                                <label htmlFor="memberName" className="block text-sm font-medium text-gray-700">Member Name</label>
                                <input type="text" id="memberName" value={memberName} onChange={e => setMemberName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="e.g., John Doe" />
                            </div>
                            <div className="flex-grow">
                                <label htmlFor="memberRole" className="block text-sm font-medium text-gray-700">Role</label>
                                <input type="text" id="memberRole" value={memberRole} onChange={e => setMemberRole(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" placeholder="e.g., Chairman" />
                            </div>
                            <button type="button" onClick={handleAddCommitteeMember} className="py-2 px-4 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 font-medium">Add Member</button>
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button type="submit" disabled={isSubmitting} className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 w-40">
                            {isSubmitting ? <Spinner/> : 'Create Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboardPage;
