import { User, Chat, INITIAL_USER, INITIAL_CHATS } from '../types';

const STORAGE_KEY_USER = 'pixelchat_user';
const STORAGE_KEY_CHATS = 'pixelchat_chats';

// --- Database Logic ---

export const getStoredUser = (): User => {
  const stored = localStorage.getItem(STORAGE_KEY_USER);
  if (!stored) {
    // Seed initial data
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(INITIAL_USER));
    return INITIAL_USER;
  }
  return JSON.parse(stored);
};

export const updateStoredUser = (updates: Partial<User>): User => {
  const current = getStoredUser();
  const updated = { ...current, ...updates };
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updated));
  return updated;
};

export const getStoredChats = (): Chat[] => {
  const stored = localStorage.getItem(STORAGE_KEY_CHATS);
  if (!stored) {
    // Seed initial data
    localStorage.setItem(STORAGE_KEY_CHATS, JSON.stringify(INITIAL_CHATS));
    return INITIAL_CHATS;
  }
  return JSON.parse(stored);
};

export const saveMessageToChat = (chatId: string, content: string, senderId: string): Chat[] => {
  const chats = getStoredChats();
  const chatIndex = chats.findIndex(c => c.id === chatId);
  
  if (chatIndex > -1) {
    const newMessage = {
      id: `m_${Date.now()}`,
      senderId,
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text' as const
    };
    
    chats[chatIndex].messages.push(newMessage);
    chats[chatIndex].lastMessage = content;
    chats[chatIndex].lastMessageTime = 'Just now';
    
    // Move this chat to top
    const chat = chats.splice(chatIndex, 1)[0];
    chats.unshift(chat);
    
    localStorage.setItem(STORAGE_KEY_CHATS, JSON.stringify(chats));
  }
  return chats;
};
