export type ViewState = 'home' | 'companion' | 'emergency' | 'services' | 'reminders' | 'contacts';

export interface Reminder {
  id: string;
  title: string;
  timeOfDay: string;
  notes?: string;
  completed: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
