// Fix: Add type definitions for Vite's import.meta.env to resolve the TypeScript error.
declare global {
  interface ImportMeta {
    readonly env: {
      readonly VITE_CLERK_PUBLISHABLE_KEY: string;
    };
  }
}

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ClerkProvider } from '@clerk/clerk-react';
import { EventProvider } from './context/EventContext';
import { ToastProvider } from './context/ToastProvider';

const PUBLISHABLE_KEY = process.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Clerk Publishable Key. Please set VITE_CLERK_PUBLISHABLE_KEY in your environment variables.");
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
        <EventProvider>
            <ToastProvider>
                <App />
            </ToastProvider>
        </EventProvider>
    </ClerkProvider>
  </React.StrictMode>
);