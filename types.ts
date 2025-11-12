// Fix: Define and export the User interface and remove the circular import to resolve type errors.
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  profilePhoto: string;
  isAdmin: boolean;
  phone?: string;
  address?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  eligibility: string;
  format: string;
  organizingCommittee: { name: string; role: string }[];
}

export interface InternationalPlayer {
  id: string;
  name: string;
  category: 'Senior Men' | 'Junior Women' | 'Senior Women' | 'Junior Men';
  country: string;
  year: number;
}

export interface AwardWinningPlayer {
  id: string;
  name: string;
  award: string;
  achievement: string;
  photoUrl: string;
}

// Fix: Add and export the Player interface to resolve an import error in PlayerCard.tsx.
export interface Player {
  id: string;
  name: string;
  position: string;
  team: string;
  photoUrl: string;
}

// Fix: Add a union type for different player categories for use in the player detail page.
export type AnyPlayer = Player | InternationalPlayer | AwardWinningPlayer;

export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Application {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  type: 'Age Certificate';
  submittedDate: string;
  status: ApplicationStatus;
  details: Record<string, any>;
}

export interface Notification {
  id: string;
  message: string;
  link: string;
  read: boolean;
  timestamp: number;
}
