import React, { useState, useEffect } from 'react';
import { User, Lock, Bell, Check } from 'lucide-react';
import { useUser } from '../context/UserContext';

export const SettingsView: React.FC = () => {
  const { user, updateUser } = useUser();
  const [formData, setFormData] = useState({
    name: user.name,
    handle: user.handle,
    bio: user.bio || '',
    email: user.email || ''
  });
  const [isSaved, setIsSaved] = useState(false);

  // Update local state if context updates externally
  useEffect(() => {
    setFormData({
        name: user.name,
        handle: user.handle,
        bio: user.bio || '',
        email: user.email || ''
    });
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setIsSaved(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        updateUser({ avatar: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    updateUser({
        name: formData.name,
        handle: formData.handle,
        bio: formData.bio,
        email: formData.email
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="flex flex-1 justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto w-full">
      <div className="flex w-full max-w-6xl flex-col gap-8 lg:flex-row">
        {/* Settings Sidebar */}
        <aside className="flex-shrink-0 lg:w-64">
            <div className="bg-surface-dark rounded-2xl p-4 border border-border-dark sticky top-6">
                <div className="flex items-center gap-3 mb-6 p-2">
                     <div 
                        className="h-10 w-10 rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${user.avatar}')` }}
                    />
                    <div className="min-w-0">
                        <p className="font-bold text-white truncate">{user.name}</p>
                        <p className="text-xs text-text-secondary truncate">{user.email || 'No email'}</p>
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-primary/10 text-primary font-medium cursor-pointer">
                        <User size={20} />
                        <span>Edit Profile</span>
                    </div>
                     <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-surface-hover hover:text-white font-medium cursor-pointer transition-colors">
                        <Lock size={20} />
                        <span>Account & Security</span>
                    </div>
                     <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-surface-hover hover:text-white font-medium cursor-pointer transition-colors">
                        <Bell size={20} />
                        <span>Notifications</span>
                    </div>
                </div>
            </div>
        </aside>

        {/* Main Form */}
        <main className="flex-1 bg-surface-dark rounded-2xl p-6 sm:p-8 border border-border-dark">
            <h1 className="text-3xl font-black text-white mb-8">Edit Profile</h1>
            
            {/* Avatar Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-border-dark">
                <div className="flex items-center gap-6">
                     <div 
                        className="h-28 w-28 rounded-full bg-cover bg-center ring-4 ring-surface-hover"
                        style={{ backgroundImage: `url('${user.avatar}')` }}
                    />
                    <div>
                        <h3 className="text-xl font-bold text-white">Profile Picture</h3>
                        <p className="text-text-secondary">Upload a new photo</p>
                    </div>
                </div>
                <label className="px-6 py-2.5 bg-surface-hover hover:bg-[#352d5a] text-white font-bold rounded-xl transition-colors cursor-pointer">
                    <span>Upload</span>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                </label>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8">
                <label className="flex flex-col gap-2">
                    <span className="text-white font-medium">Display Name</span>
                    <input 
                        name="name"
                        type="text" 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-background-dark border border-border-dark rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                </label>
                 <label className="flex flex-col gap-2">
                    <span className="text-white font-medium">Username</span>
                    <input 
                        name="handle"
                        type="text" 
                        value={formData.handle}
                        onChange={handleChange}
                        className="w-full bg-background-dark border border-border-dark rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                </label>
                 <label className="flex flex-col gap-2 md:col-span-2">
                    <span className="text-white font-medium">Bio</span>
                    <textarea 
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        className="w-full bg-background-dark border border-border-dark rounded-xl px-4 py-3.5 text-white min-h-[120px] resize-y focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                </label>
            </div>

            <div className="flex justify-end gap-4 pt-4 items-center">
                {isSaved && (
                    <span className="text-green-500 flex items-center gap-1 text-sm font-medium animate-in fade-in">
                        <Check size={16} /> Saved Successfully
                    </span>
                )}
                <button className="px-8 py-3 bg-surface-hover hover:bg-[#352d5a] text-white font-bold rounded-xl transition-colors">
                    Cancel
                </button>
                <button 
                    onClick={handleSave}
                    className="px-8 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg shadow-primary/20 transition-colors"
                >
                    Save Changes
                </button>
            </div>
        </main>
      </div>
    </div>
  );
};
