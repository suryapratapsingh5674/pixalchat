import React from 'react';
import { ViewState } from '../types';
import { MessageSquare, Users, Phone, Settings, LogOut } from 'lucide-react';
import { useUser } from '../context/UserContext';

interface LayoutProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  const { user } = useUser();

  const navItems = [
    { view: ViewState.DASHBOARD, icon: MessageSquare, label: 'Chat' },
    { view: ViewState.PROFILE, icon: Users, label: 'Profile' },
    { view: ViewState.SETTINGS, icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen w-full antialiased bg-background-dark text-white">
      {/* Slim Sidebar */}
      <aside className="flex h-full w-20 flex-col items-center bg-surface-dark py-6 border-r border-border-dark z-20">
        <div className="mb-8 cursor-pointer" onClick={() => onChangeView(ViewState.DASHBOARD)}>
          <div className="text-primary">
            <MessageSquare size={32} fill="currentColor" />
          </div>
        </div>

        <nav className="flex flex-col items-center gap-6 w-full">
          {navItems.map((item) => {
            const isActive = item.view === currentView || (item.view === ViewState.DASHBOARD && currentView === ViewState.DASHBOARD);
            const Icon = item.icon;
            
            return (
              <button
                key={item.label}
                onClick={() => onChangeView(item.view)}
                className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                  isActive 
                    ? 'bg-primary/20 text-primary' 
                    : 'text-gray-400 hover:bg-surface-hover hover:text-primary'
                }`}
                title={item.label}
              >
                <Icon size={24} className={isActive ? "fill-current" : ""} />
              </button>
            );
          })}
          
           <button
                className="flex h-12 w-12 items-center justify-center rounded-xl text-gray-400 hover:bg-surface-hover hover:text-primary transition-colors"
                title="Calls"
              >
                <Phone size={24} />
              </button>
        </nav>

        <div className="mt-auto flex flex-col items-center gap-6">
          <button
            onClick={() => onChangeView(ViewState.LOGIN)}
            className="flex h-12 w-12 items-center justify-center rounded-xl text-gray-400 hover:bg-surface-hover hover:text-red-500 transition-colors"
            title="Logout"
          >
            <LogOut size={24} />
          </button>
          
          <div 
            className="relative cursor-pointer group"
            onClick={() => onChangeView(ViewState.PROFILE)}
          >
            <div 
              className="h-12 w-12 rounded-full bg-cover bg-center ring-2 ring-transparent group-hover:ring-primary transition-all"
              style={{ backgroundImage: `url('${user.avatar}')` }}
            />
            <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full border-2 border-surface-dark bg-green-500"></span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
};
