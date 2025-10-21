import apiInvoker from '@/lib/apiInvoker';
import { END_POINT } from '@/lib/apiURL';

export interface ChatMessage {
  id: number;
  message: string;
  user: string;
  is_bot: boolean;
  created_at: string;
}

export interface FirebaseTokenResponse {
  token: string;
}

export interface ChatMessagesResponse {
  items: ChatMessage[];
  page: number;
  pages: number;
  size: number;
  total: number;
}

export const getChatMessages = (page: number = 1, size: number = 20) => {
  return apiInvoker<ChatMessagesResponse>(END_POINT.user.chat.getMessages + `?page=${page}&size=${size}`, 'GET');
};

export const getFirebaseToken = () => {
  return apiInvoker<FirebaseTokenResponse>(END_POINT.user.chat.getFirebaseToken, 'POST');
};

export const sendChatMessage = (message: string) => {
  return apiInvoker<ChatMessage>(END_POINT.user.chat.sendMessage, 'POST', { message });
};

export const getChatMessageById = (id: number) => {
  return apiInvoker<ChatMessage>(END_POINT.user.chat.getMessageById(id.toString()), 'GET');
};
