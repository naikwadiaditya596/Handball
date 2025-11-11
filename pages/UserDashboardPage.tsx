import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
import { FullScreenLoader } from '../components/Spinner';
import { useToast } from '../context/ToastProvider';
import Spinner from '../components/Spinner';

const UserDashboardPage: React.FC = () => {
    const { isLoaded, isSignedIn, user } = useUser();
    const addToast = useToast();
    
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        if (user) {
            // Fix: Use unsafeMetadata for client-side updates as publicMetadata is read-only from the frontend.
            setPhone(user.unsafeMetadata.phone as string || '');
            setAddress(user.unsafeMetadata.address as string || '');
        }
    }, [user]);
    
    if (!isLoaded) {
        return <FullScreenLoader />;
    }

    if (!isSignedIn) {
        return null; // Or a redirect, but Clerk's <Protect> should handle this
    }

    const handleProfileUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        
        setIsUpdating(true);
        try {
            // Fix: Update unsafeMetadata instead of publicMetadata, which cannot be updated from the client-side.
            await user.update({
                unsafeMetadata: {
                    ...user.unsafeMetadata,
                    phone,
                    address
                }
            });
            addToast('Profile updated successfully!', 'success');
        } catch (error) {
            console.error(error);
            addToast('Failed to update profile. Please try again.', 'error');
        } finally {
            setIsUpdating(false);
        }
    };

    const QuickLinkCard: React.FC<{ to: string; title: string; description: string; icon: React.ReactNode }> = ({ to, title, description, icon }) => (
        <Link to={to} className="block bg-white p-6 rounded-lg shadow-soft-lg hover:shadow-soft-xl hover:-translate-y-1 transition-transform duration-300">
            <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    {icon}
                </div>
                <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{description}</p>
                </div>
            </div>
        </Link>
    );

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile & Quick Links */}
                <div className="lg:col-span-1 space-y-8">
                    {/* Profile Card */}
                    <div className="bg-white rounded-lg shadow-soft-lg p-6 text-center">
                        <img 
                            // Fix: Correct property for profile image URL is `imageUrl`, not `profileImageUrl`.
                            src={user.imageUrl} 
                            alt={`${user.fullName}'s profile`} 
                            className="w-24 h-24 rounded-full mx-auto border-4 border-blue-200"
                        />
                        <h1 className="mt-4 text-2xl font-bold text-gray-900">{user.fullName}</h1>
                        <p className="text-sm text-gray-500">{user.primaryEmailAddress?.emailAddress}</p>
                    </div>

                    {/* Quick Links Card */}
                    <div className="bg-white rounded-lg shadow-soft-lg p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Links</h2>
                        <div className="space-y-4">
                             <QuickLinkCard 
                                to="/age-certificate"
                                title="Apply for Certificate"
                                description="Fill out the form for your official Age Certificate."
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
                             />
                        </div>
                    </div>
                </div>

                {/* Right Column: Main Content */}
                <div className="lg:col-span-2 space-y-8">
                     {/* Update Information Form */}
                     <div className="bg-white rounded-lg shadow-soft-lg p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Update My Information</h2>
                         <form onSubmit={handleProfileUpdate} className="space-y-4">
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input 
                                    type="tel" 
                                    id="phone" 
                                    value={phone} 
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="e.g., +91 1234567890"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                                <textarea 
                                    id="address" 
                                    rows={3}
                                    value={address} 
                                    onChange={(e) => setAddress(e.target.value)}
                                    placeholder="e.g., 123 Handball St, New Delhi"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                ></textarea>
                            </div>
                             <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={isUpdating}
                                    className="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 w-40"
                                >
                                    {isUpdating ? <Spinner /> : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboardPage;