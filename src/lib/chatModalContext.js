import { createContext, useContext } from 'react';

export const ChatModalContext = createContext(null);

export function useChatModal() {
  const ctx = useContext(ChatModalContext);
  if (!ctx) throw new Error('useChatModal must be used inside <ChatModalProvider>');
  return ctx;
}
