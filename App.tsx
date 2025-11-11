
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Protect } from '@clerk/clerk-react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toaster from './components/Toaster';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CompetitionsPage from './pages/CompetitionsPage';
import EventDetailPage from './pages/EventDetailPage';
import PlayersPage from './pages/PlayersPage';
import PlayerDetailPage from './pages/PlayerDetailPage';
import ContactPage from './pages/ContactPage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import UserDashboardPage from './pages/UserDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import MediaPage from './pages/MediaPage';
import CircularsPage from './pages/CircularsPage';
import ResultsPage from './pages/ResultsPage';
import AffiliatedUnitsPage from './pages/AffiliatedUnitsPage';
import AgeCertificatePage from './pages/AgeCertificatePage';
import AwardsPage from './pages/AwardsPage';


const App: React.FC = () => {
  return (
    <Router>
        <div className="flex flex-col min-h-screen font-sans bg-gray-50">
            <Navbar />
            <Toaster />
            <main className="flex-grow">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/competitions" element={<CompetitionsPage />} />
                    <Route path="/competitions/:eventId" element={<EventDetailPage />} />
                    <Route path="/players" element={<PlayersPage />} />
                    <Route path="/players/:playerId" element={<PlayerDetailPage />} />
                    <Route path="/awards" element={<AwardsPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/media" element={<MediaPage />} />
                    <Route path="/circulars" element={<CircularsPage />} />
                    <Route path="/results" element={<ResultsPage />} />
                    <Route path="/affiliated-units" element={<AffiliatedUnitsPage />} />
                    
                    {/* Auth Routes */}
                    <Route path="/sign-in/*" element={<SignInPage />} />
                    <Route path="/sign-up/*" element={<SignUpPage />} />

                    {/* Protected Routes */}
                    <Route
                        path="/dashboard"
                        element={
                            <Protect fallback={<Navigate to="/sign-in?redirect_url=/dashboard" replace />}>
                                <UserDashboardPage />
                            </Protect>
                        }
                    />
                     <Route
                        path="/age-certificate"
                        element={
                             <Protect fallback={<Navigate to="/sign-in?redirect_url=/age-certificate" replace />}>
                                <AgeCertificatePage />
                            </Protect>
                        }
                    />
                    <Route
                        path="/admin/dashboard"
                        element={
                           <Protect
                             role="org:admin"
                             fallback={<Navigate to="/dashboard" replace />}
                           >
                             <AdminDashboardPage />
                           </Protect>
                        }
                    />
                </Routes>
            </main>
            <Footer />
        </div>
    </Router>
  );
};

export default App;
