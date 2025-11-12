
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SignedIn, SignedOut, UserButton, useUser } from '@clerk/clerk-react';
import { useNotifications } from '../hooks/useNotifications';
import NotificationsDropdown from './NotificationsDropdown';

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const { user } = useUser();
    
    const isAdmin = user?.publicMetadata?.role === 'admin' || user?.organizationMemberships[0]?.role === 'org:admin';

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            isActive ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'
        }`;
    const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
        `block px-3 py-2 rounded-md text-base font-medium transition-colors ${
            isActive ? 'bg-blue-600 text-white' : 'text-gray-200 hover:bg-gray-700 hover:text-white'
        }`;
        
    const { notifications, unreadCount, markAllAsRead } = useNotifications();

    return (
        <nav className="bg-gray-800 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 text-white text-xl font-bold">
                            HAI
                        </Link>
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                <NavLink to="/" className={navLinkClass}>Home</NavLink>
                                <NavLink to="/about" className={navLinkClass}>About</NavLink>
                                <NavLink to="/competitions" className={navLinkClass}>Competitions</NavLink>
                                <NavLink to="/players" className={navLinkClass}>Players</NavLink>
                                <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-4 flex items-center md:ml-6">
                             <SignedIn>
                                <div className="relative">
                                    <button 
                                        onClick={() => setIsNotificationsOpen(prev => !prev)}
                                        className="p-2 rounded-full text-gray-300 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                                        aria-label="View notifications"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                        {unreadCount > 0 && (
                                            <span className="absolute top-0 right-0 block h-4 w-4 transform -translate-y-1/2 translate-x-1/2 rounded-full text-white bg-red-600 text-xs flex items-center justify-center">
                                                {unreadCount}
                                            </span>
                                        )}
                                    </button>
                                    {isNotificationsOpen && <NotificationsDropdown notifications={notifications} onMarkAllAsRead={markAllAsRead} onClose={() => setIsNotificationsOpen(false)} />}
                                </div>
                                {isAdmin && (
                                    <Link to="/admin/dashboard" className="ml-4 text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                                        Admin
                                    </Link>
                                )}
                                <Link to="/dashboard" className="ml-4 text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                                        Dashboard
                                </Link>
                                <div className="ml-4">
                                    <UserButton afterSignOutUrl="/" />
                                </div>
                            </SignedIn>
                            <SignedOut>
                                <Link to="/sign-in" className="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Sign In</Link>
                                <Link to="/sign-up" className="ml-4 text-white bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">Sign Up</Link>
                            </SignedOut>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                            aria-controls="mobile-menu"
                            aria-expanded="false"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            ) : (
                                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden" id="mobile-menu">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLink to="/" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Home</NavLink>
                        <NavLink to="/about" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>About</NavLink>
                        <NavLink to="/competitions" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Competitions</NavLink>
                        <NavLink to="/players" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Players</NavLink>
                        <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Contact</NavLink>
                    </div>
                    <div className="pt-4 pb-3 border-t border-gray-700">
                        <div className="px-2 space-y-1">
                             <SignedIn>
                                <div className="flex items-center px-3 mb-3">
                                    <UserButton afterSignOutUrl="/" />
                                    <div className="ml-3">
                                        <p className="text-base font-medium leading-none text-white">{user?.fullName}</p>
                                        <p className="text-sm font-medium leading-none text-gray-400">{user?.primaryEmailAddress?.emailAddress}</p>
                                    </div>
                                </div>
                                 <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-gray-700" onClick={() => setIsOpen(false)}>My Dashboard</Link>
                                {isAdmin && (
                                     <Link to="/admin/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-gray-700" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
                                )}
                            </SignedIn>
                            <SignedOut>
                                <Link to="/sign-in" className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:bg-gray-700 hover:text-white" onClick={() => setIsOpen(false)}>Sign In</Link>
                                <Link to="/sign-up" className="block w-full text-left mt-1 px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:bg-gray-700 hover:text-white" onClick={() => setIsOpen(false)}>Sign Up</Link>
                            </SignedOut>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;