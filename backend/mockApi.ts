import { User, Event, Application, ApplicationStatus } from '../types';
import { INITIAL_EVENTS, MOCK_APPLICATIONS } from '../constants';

// Mock DBs
let events: Event[] = [...INITIAL_EVENTS];
let applications: Application[] = [...MOCK_APPLICATIONS];
// In a real app, this data would come from Clerk's API or your own DB
let users = [
    { id: 'user_2iJbL1b9dY8fG3hA5kC7mN0pQ2r', fullName: 'Rohan Deshmukh', email: 'rohan.deshmukh@example.com', publicMetadata: { role: 'member' } },
    { id: 'user_2iJbL2c4eF6gH8iA0kC3mN5pQ7s', fullName: 'Nisha Gupta', email: 'nisha.gupta@example.com', publicMetadata: { role: 'member' } },
    { id: 'user_2iJbL3d5fG7hI9jB1lD4nO6rS8t', fullName: 'Admin User', email: 'admin@hai.com', publicMetadata: { role: 'admin' } }
];
let eventRegistrations: { userId: string, eventId: string }[] = [
    { userId: 'user_2iJbL1b9dY8fG3hA5kC7mN0pQ2r', eventId: 'evt1' }
];


const simulateDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

// Event Management
export const mockFetchEvents = async (): Promise<Event[]> => {
    await simulateDelay(300);
    return [...events];
};

export const mockAddEvent = async (eventData: Omit<Event, 'id'>): Promise<Event> => {
    await simulateDelay(500);
    const newEvent: Event = {
        id: String(Date.now()),
        ...eventData,
    };
    // Prepend new events so they appear at the top
    events.unshift(newEvent);
    return newEvent;
};

export const mockUpdateEvent = async (updatedEvent: Event): Promise<Event> => {
    await simulateDelay(400);
    const index = events.findIndex(e => e.id === updatedEvent.id);
    if (index === -1) throw new Error('Event not found');
    events[index] = updatedEvent;
    return updatedEvent;
};

export const mockDeleteEvent = async (eventId: string): Promise<{ success: boolean }> => {
    await simulateDelay(600);
    events = events.filter(e => e.id !== eventId);
    return { success: true };
};

// Application Management
export const mockFetchApplications = async (): Promise<Application[]> => {
    await simulateDelay(500);
    return [...applications];
};

export const mockUpdateApplicationStatus = async (appId: string, status: ApplicationStatus): Promise<Application> => {
    await simulateDelay(300);
    const app = applications.find(a => a.id === appId);
    if (!app) throw new Error('Application not found');
    app.status = status;
    return { ...app };
};

export const mockFetchUserApplications = async (userId: string): Promise<Application[]> => {
    await simulateDelay(400);
    return applications.filter(app => app.userId === userId);
};

// User Management
export const mockFetchUsers = async (): Promise<any[]> => {
    await simulateDelay(700);
    return [...users];
};

// Event Registration
export const mockRegisterForEvent = async (userId: string, eventId: string): Promise<{ success: boolean, message: string }> => {
    await simulateDelay(300);
    if (eventRegistrations.some(r => r.userId === userId && r.eventId === eventId)) {
        return { success: false, message: 'Already registered for this event.' };
    }
    eventRegistrations.push({ userId, eventId });
    return { success: true, message: 'Successfully registered for the event!' };
};

export const mockGetUserRegistrations = async (userId: string): Promise<Event[]> => {
    await simulateDelay(400);
    const registeredEventIds = eventRegistrations.filter(r => r.userId === userId).map(r => r.eventId);
    return events.filter(e => registeredEventIds.includes(e.id));
};
