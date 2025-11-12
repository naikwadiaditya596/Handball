import * as mockApi from '../backend/mockApi';
import { User, Event, Application, ApplicationStatus } from '../types';

// In a real app, this would make network requests.
// Here, we're just calling our mock API.

// Event API
export const fetchEvents = (): Promise<Event[]> => {
    return mockApi.mockFetchEvents();
};

export const addEvent = (eventData: Omit<Event, 'id'>): Promise<Event> => {
    return mockApi.mockAddEvent(eventData);
};

export const updateEvent = (eventData: Event): Promise<Event> => {
    return mockApi.mockUpdateEvent(eventData);
};

export const deleteEvent = (eventId: string): Promise<{ success: boolean }> => {
    return mockApi.mockDeleteEvent(eventId);
};

// User API
export const fetchUsers = (): Promise<any[]> => {
    return mockApi.mockFetchUsers();
};

// Application API
export const fetchApplications = (): Promise<Application[]> => {
    return mockApi.mockFetchApplications();
};

export const fetchUserApplications = (userId: string): Promise<Application[]> => {
    return mockApi.mockFetchUserApplications(userId);
};

export const updateApplicationStatus = (appId: string, status: ApplicationStatus): Promise<Application> => {
    return mockApi.mockUpdateApplicationStatus(appId, status);
};

// Registration API
export const registerForEvent = (userId: string, eventId: string): Promise<{ success: boolean, message: string }> => {
    return mockApi.mockRegisterForEvent(userId, eventId);
};

export const getUserRegistrations = (userId: string): Promise<Event[]> => {
    return mockApi.mockGetUserRegistrations(userId);
};
