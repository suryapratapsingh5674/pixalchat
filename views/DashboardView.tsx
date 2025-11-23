import React, { useState, useEffect } from 'react';
import { Chat } from '../types';
import { getStoredChats, saveMessageToChat } from '../utils/storage';
import { Search, Plus, MoreVertical, Phone, Video, Paperclip, Smile, Send, CheckCheck, FileText, Download } from 'lucide-react';
import { useUser } from '../context/UserContext';

export const DashboardView: React.FC = () => {
  const { user } = useUser();
  const [chats, setChats] = useState<Chat[]>([]);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');

  // Load chats on mount
  useEffect(() => {
    setChats(getStoredChats());
  }, []);

  const activeChat = chats.find(c => c.id === selectedChatId);

  const handleSendMessage = () => {
    if (!selectedChatId || !messageInput.trim()) return;
    
    // Optimistically update UI and save to storage
    const updatedChats = saveMessageToChat(selectedChatId, messageInput.trim(), user.id);
    setChats(updatedChats);
    setMessageInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-full w-full">
      {/* Chat Sidebar (Left) */}
      <section className="flex h-full w-[360px] shrink-0 flex-col border-r border-border-dark bg-surface-dark">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-white">Chats</h1>
            <button className="p-2 hover:bg-surface-hover rounded-lg text-text-secondary hover:text-white transition-colors">
                <Plus size={24} />
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
            <input 
                type="text" 
                placeholder="Search conversations"
                className="w-full bg-surface-hover rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-text-secondary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1">
            {chats.map(chat => {
                const isSelected = chat.id === selectedChatId;
                return (
                    <div 
                        key={chat.id}
                        onClick={() => setSelectedChatId(chat.id)}
                        className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-colors ${isSelected ? 'bg-primary/10' : 'hover:bg-surface-hover'}`}
                    >
                        <div className="relative shrink-0">
                            <div 
                                className="h-12 w-12 rounded-full bg-cover bg-center"
                                style={{ backgroundImage: `url('${chat.partner.avatar}')` }}
                            />
                            {chat.partner.status === 'online' && (
                                <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full border-2 border-surface-dark bg-green-500"></span>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline mb-0.5">
                                <p className={`font-semibold truncate ${isSelected ? 'text-primary' : 'text-white'}`}>{chat.partner.name}</p>
                                <span className="text-xs text-text-secondary shrink-0">{chat.lastMessageTime}</span>
                            </div>
                            <p className={`text-sm truncate ${chat.unreadCount > 0 ? 'text-white font-medium' : 'text-text-secondary'}`}>
                                {chat.unreadCount > 0 && <span className="mr-1 text-primary">Typing...</span>}
                                {chat.lastMessage}
                            </p>
                        </div>
                        {chat.unreadCount > 0 && (
                            <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center shrink-0">
                                <span className="text-[10px] font-bold text-white">{chat.unreadCount}</span>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
      </section>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col bg-background-dark min-w-0 relative">
        {selectedChatId && activeChat ? (
            <>
                {/* Chat Header */}
                <header className="h-[80px] border-b border-border-dark bg-surface-dark px-6 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div 
                                className="h-10 w-10 rounded-full bg-cover bg-center"
                                style={{ backgroundImage: `url('${activeChat.partner.avatar}')` }}
                            />
                            {activeChat.partner.status === 'online' && (
                                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full border-2 border-surface-dark bg-green-500"></span>
                            )}
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white leading-tight">{activeChat.partner.name}</h2>
                            <p className="text-sm text-green-500 font-medium">Online</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <button className="p-2.5 text-text-secondary hover:text-white hover:bg-surface-hover rounded-xl transition-colors">
                            <Phone size={20} />
                        </button>
                        <button className="p-2.5 text-text-secondary hover:text-white hover:bg-surface-hover rounded-xl transition-colors">
                            <Video size={20} />
                        </button>
                        <button className="p-2.5 text-text-secondary hover:text-white hover:bg-surface-hover rounded-xl transition-colors">
                            <MoreVertical size={20} />
                        </button>
                    </div>
                </header>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="flex items-center justify-center gap-4 opacity-50 my-4">
                        <div className="h-[1px] bg-border-dark flex-1"></div>
                        <span className="text-xs font-medium text-text-secondary">Today</span>
                        <div className="h-[1px] bg-border-dark flex-1"></div>
                    </div>

                    {activeChat.messages.map((msg) => {
                        const isMe = msg.senderId === user.id;
                        return (
                            <div key={msg.id} className={`flex gap-3 ${isMe ? 'justify-end' : 'justify-start'}`}>
                                {!isMe && (
                                    <div 
                                        className="h-8 w-8 rounded-full bg-cover bg-center shrink-0 self-end mb-1"
                                        style={{ backgroundImage: `url('${activeChat.partner.avatar}')` }}
                                    />
                                )}
                                <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                                    {msg.type === 'text' && (
                                        <div className={`px-4 py-3 rounded-2xl ${
                                            isMe 
                                                ? 'bg-primary text-white rounded-tr-sm' 
                                                : 'bg-surface-hover text-white rounded-tl-sm'
                                        }`}>
                                            <p className="text-sm leading-relaxed">{msg.content}</p>
                                        </div>
                                    )}
                                    {msg.type === 'image' && msg.imageUrl && (
                                        <div className="rounded-2xl overflow-hidden border border-border-dark max-w-sm">
                                            <img src={msg.imageUrl} alt="Attached" className="w-full h-auto" />
                                        </div>
                                    )}
                                    <div className={`flex items-center gap-1 mt-1.5 ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                                        <span className="text-[10px] text-text-secondary font-medium">{msg.timestamp}</span>
                                        {isMe && <CheckCheck size={14} className="text-blue-400" />}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                {/* Input */}
                <footer className="p-4 bg-surface-dark border-t border-border-dark shrink-0">
                    <div className="flex items-end gap-3 bg-surface-hover p-2 rounded-2xl border border-transparent focus-within:border-primary/50 transition-all">
                         <button className="p-3 text-text-secondary hover:text-white rounded-xl hover:bg-surface-dark transition-colors">
                            <Smile size={24} />
                        </button>
                        <button className="p-3 text-text-secondary hover:text-white rounded-xl hover:bg-surface-dark transition-colors">
                            <Paperclip size={24} />
                        </button>
                        <textarea 
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Type a message..." 
                            rows={1}
                            className="flex-1 bg-transparent text-white placeholder:text-text-secondary py-3 px-2 focus:outline-none resize-none max-h-32 min-h-[48px]"
                        />
                         <button 
                            onClick={handleSendMessage}
                            disabled={!messageInput.trim()}
                            className="p-3 bg-primary hover:bg-primary-hover text-white rounded-xl shadow-lg shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                         >
                            <Send size={20} fill="currentColor" />
                        </button>
                    </div>
                </footer>
            </>
        ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="h-24 w-24 rounded-full bg-surface-hover flex items-center justify-center mb-6 animate-bounce-slow">
                    <div className="text-primary">
                         <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Welcome to PixelChat</h2>
                <p className="text-text-secondary max-w-md text-lg">Select a conversation from the sidebar to start messaging or create a new one.</p>
            </div>
        )}
      </main>

      {/* Context Sidebar (Right) - Only if chat selected */}
      {selectedChatId && activeChat && (
         <aside className="hidden lg:flex w-[320px] shrink-0 flex-col border-l border-border-dark bg-surface-dark p-6">
             <div className="flex flex-col items-center text-center mb-8">
                <div 
                    className="h-28 w-28 rounded-full bg-cover bg-center mb-4 ring-4 ring-surface-hover"
                    style={{ backgroundImage: `url('${activeChat.partner.avatar}')` }}
                />
                <h2 className="text-xl font-bold text-white">{activeChat.partner.name}</h2>
                <p className="text-primary text-sm font-medium mb-2">{activeChat.partner.handle}</p>
                <p className="text-text-secondary text-sm leading-relaxed">{activeChat.partner.role || 'No bio available.'}</p>
                
                <button className="mt-6 w-full py-2.5 bg-primary/10 text-primary hover:bg-primary/20 font-bold rounded-xl transition-all">
                    Following
                </button>
             </div>

             <div className="h-[1px] w-full bg-border-dark mb-6"></div>

             <div>
                <h3 className="text-white font-bold mb-4">Shared Files</h3>
                <div className="space-y-3">
                    {[
                        { name: 'menu_final.pdf', size: '1.2 MB', icon: 'pdf' },
                        { name: 'meeting_notes.docx', size: '24 KB', icon: 'doc' }
                    ].map((file, i) => (
                        <div key={i} className="flex items-center gap-3 p-2 hover:bg-surface-hover rounded-xl group cursor-pointer transition-colors">
                            <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${file.icon === 'pdf' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>
                                <FileText size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-sm font-medium truncate">{file.name}</p>
                                <p className="text-xs text-text-secondary">{file.size}</p>
                            </div>
                            <button className="p-1.5 text-text-secondary hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                <Download size={18} />
                            </button>
                        </div>
                    ))}
                </div>
             </div>
         </aside>
      )}
    </div>
  );
};
