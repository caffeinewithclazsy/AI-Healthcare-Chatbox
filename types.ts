
export interface Message {
  id: string;
  text: string;
  sender: 'ai' | 'user';
  timestamp: string;
}
