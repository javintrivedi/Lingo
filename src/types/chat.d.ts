export type Message = {
  id: string;
  text: string;
  senderId: string;
  senderName: string;
  timestamp: number;
  translatedText?: string;
};
