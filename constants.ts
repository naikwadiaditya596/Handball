import { Player, InternationalPlayer, AwardWinningPlayer, Event, Application } from './types';

// Fix: Create mock data for events and players to resolve import errors across the application.
export const INITIAL_EVENTS: Event[] = [
    {
        id: 'evt1',
        title: 'Senior State Handball Championship',
        date: '2024-09-15',
        location: 'Pune, Maharashtra',
        description: 'The premier state-level handball championship for senior men and women. Come witness the best talent from across Maharashtra.',
        eligibility: 'Open to all registered senior players in Maharashtra.',
        format: 'League cum Knockout',
        organizingCommittee: [
            { name: 'Mr. Rajesh Sharma', role: 'Chairman' },
            { name: 'Ms. Priya Singh', role: 'Secretary' },
        ],
    },
    {
        id: 'evt2',
        title: 'Junior Inter-District Tournament',
        date: '2024-10-20',
        location: 'Nagpur, Maharashtra',
        description: 'A platform for young and upcoming handball stars to showcase their skills. The future of Maharashtra handball is here.',
        eligibility: 'Under-19 players from all affiliated districts.',
        format: 'Round Robin',
        organizingCommittee: [
            { name: 'Mr. Anand Joshi', role: 'Tournament Director' },
            { name: 'Ms. Sunita Patil', role: 'Coordinator' },
        ],
    },
];

export const MOCK_PLAYERS: Player[] = [
    { id: 'p1', name: 'Rohan Deshmukh', position: 'Left Back', team: 'Pune Panthers', photoUrl: 'https://picsum.photos/seed/rohan/400/600' },
    { id: 'p2', name: 'Aditya Shinde', position: 'Goalkeeper', team: 'Mumbai Masters', photoUrl: 'https://picsum.photos/seed/aditya/400/600' },
    { id: 'p3', name: 'Sameer Patil', position: 'Pivot', team: 'Nagpur Ninjas', photoUrl: 'https://picsum.photos/seed/sameer/400/600' },
    { id: 'p4', name: 'Kiran Yadav', position: 'Right Wing', team: 'Nashik Queens', photoUrl: 'https://picsum.photos/seed/kiran/400/600' },
    { id: 'p5', name: 'Vikram Rathod', position: 'Center Back', team: 'Kolhapur Kings', photoUrl: 'https://picsum.photos/seed/vikram/400/600' },
    { id: 'p6', name: 'Nisha Gupta', position: 'Left Wing', team: 'Pune Panthers', photoUrl: 'https://picsum.photos/seed/nisha/400/600' },
    { id: 'p7', name: 'Priya Sharma', position: 'Goalkeeper', team: 'Mumbai Masters', photoUrl: 'https://picsum.photos/seed/priya/400/600' },
];

export const INTERNATIONAL_PLAYERS_DATA: InternationalPlayer[] = [
    { id: 'ip1', name: 'Anjali Rao', category: 'Senior Women', country: 'India', year: 2023 },
    { id: 'ip2', name: 'Suresh Kumar', category: 'Senior Men', country: 'India', year: 2022 },
    { id: 'ip3', name: 'Manish Singh', category: 'Junior Men', country: 'India', year: 2024 },
    { id: 'ip4', name: 'Bikram Rai', category: 'Senior Men', country: 'Nepal', year: 2023 },
    { id: 'ip5', name: 'Sunita Lama', category: 'Senior Women', country: 'Nepal', year: 2024 },
    { id: 'ip6', name: 'Dasun Perera', category: 'Senior Men', country: 'Sri Lanka', year: 2022 },
];

export const AWARD_WINNING_PLAYERS_DATA: AwardWinningPlayer[] = [
    {
        id: 'awp1',
        name: 'Arjun Mehra',
        award: 'Shiv Chhatrapati Award',
        achievement: 'Recognized for outstanding contribution to Handball in Maharashtra and representing India at the international level.',
        photoUrl: 'https://picsum.photos/seed/arjun/400/400'
    },
    {
        id: 'awp2',
        name: 'Sneha Reddy',
        award: 'Player of the Year 2023',
        achievement: 'Top scorer in the Senior National Handball Championship 2023, leading her team to victory.',
        photoUrl: 'https://picsum.photos/seed/sneha/400/400'
    }
];

export const MOCK_APPLICATIONS: Application[] = [
    {
        id: 'app1',
        userId: 'user_2iJbL1b9dY8fG3hA5kC7mN0pQ2r',
        userName: 'Rohan Deshmukh',
        userEmail: 'rohan.deshmukh@example.com',
        type: 'Age Certificate',
        submittedDate: '2024-07-20',
        status: 'Pending',
        details: {
            fullName: 'Rohan Deshmukh',
            dob: '2005-05-15',
            fatherName: 'Sanjay Deshmukh',
            motherName: 'Meena Deshmukh'
        }
    },
    {
        id: 'app2',
        userId: 'user_2iJbL2c4eF6gH8iA0kC3mN5pQ7s',
        userName: 'Nisha Gupta',
        userEmail: 'nisha.gupta@example.com',
        type: 'Age Certificate',
        submittedDate: '2024-07-18',
        status: 'Approved',
        details: {
            fullName: 'Nisha Gupta',
            dob: '2004-11-22',
            fatherName: 'Anil Gupta',
            motherName: 'Sunita Gupta'
        }
    },
    {
        id: 'app3',
        userId: 'user_2iJbL1b9dY8fG3hA5kC7mN0pQ2r',
        userName: 'Rohan Deshmukh',
        userEmail: 'rohan.deshmukh@example.com',
        type: 'Age Certificate',
        submittedDate: '2023-11-10',
        status: 'Rejected',
        details: {
            fullName: 'Rohan Deshmukh',
            dob: '2005-05-15',
            fatherName: 'Sanjay Deshmukh',
            motherName: 'Meena Deshmukh'
        }
    }
];
