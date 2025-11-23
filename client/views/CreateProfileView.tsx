import React, { useState } from 'react';
import { ViewState } from '../types';
import { MessageSquare, Upload, ArrowRight } from 'lucide-react';
import { useUser } from '../context/UserContext';

interface CreateProfileViewProps {
  onChangeView: (view: ViewState) => void;
}

export const CreateProfileView: React.FC<CreateProfileViewProps> = ({ onChangeView }) => {
  const { updateUser } = useUser();
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setAvatarPreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
        name: name || 'New User',
        bio: bio,
        avatar: avatarPreview || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBcfFVVt4dLPJzEqH8MyXbgzHEWBKXH4hlAH5qqrdgXYHpaiWKwx87W8AedQWG8EjNURZOkwjI1J50i6LJMR8Yp5NadrFDZX_hj37VLrgqZXppxifAw7lhOD3KlAW3J0Vu3rtJQRHHlTdNogebfLkfOZvASu5Ehrvp2DxA5Nerp0KrENGVUDRB6p6tjlJpm8hCBYf_dGDXYKvZA_XWtwfBWLb5QBoM5PCn5pYsyZabJmaMJE3MCwWWYkRSSKjmKEdP4xIa3tsj2AWu'
    });
    onChangeView(ViewState.DASHBOARD);
  };

  return (
    <div className="flex h-screen w-full flex-col bg-background-dark overflow-y-auto">
      <header className="flex items-center justify-between px-8 py-6 border-b border-border-dark">
         <div className="flex items-center gap-3 text-white">
            <div className="bg-primary p-2 rounded-lg">
                <MessageSquare size={20} fill="currentColor" />
            </div>
            <h2 className="text-lg font-bold">PixelChat</h2>
        </div>
        <button onClick={() => onChangeView(ViewState.LOGIN)} className="text-sm font-medium text-text-secondary hover:text-white">
            Back to Login
        </button>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10 space-y-3">
                <h1 className="text-4xl font-black text-white">Create Your Profile</h1>
                <p className="text-text-secondary text-lg">Let's set up your profile so others can find you.</p>
            </div>

            <div className="flex flex-col items-center gap-6 mb-10">
                <label className="relative group cursor-pointer">
                    <div 
                        className="h-32 w-32 rounded-full bg-surface-hover ring-4 ring-surface-hover group-hover:ring-primary transition-all flex items-center justify-center overflow-hidden bg-cover bg-center"
                        style={{ backgroundImage: avatarPreview ? `url('${avatarPreview}')` : 'none' }}
                    >
                         {!avatarPreview && <Upload size={32} className="text-text-secondary group-hover:text-primary transition-colors" />}
                    </div>
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-surface-dark px-3 py-1 rounded-full border border-border-dark shadow-xl">
                        <span className="text-xs font-bold text-white whitespace-nowrap">Upload</span>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                </label>
                <p className="text-white font-bold text-lg">Upload a Profile Picture</p>
            </div>

            <form className="w-full flex flex-col gap-6" onSubmit={handleSubmit}>
                <label className="flex flex-col gap-2">
                    <div className="flex justify-between">
                        <span className="text-white font-medium">Display Name</span>
                        <span className="text-text-secondary text-xs">{name.length} / 20</span>
                    </div>
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        maxLength={20}
                        className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3.5 text-white placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                </label>

                 <label className="flex flex-col gap-2">
                    <div className="flex justify-between">
                        <span className="text-white font-medium">Bio</span>
                        <span className="text-text-secondary text-xs">{bio.length} / 150</span>
                    </div>
                    <textarea 
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Tell us a little about yourself..."
                        maxLength={150}
                        className="w-full bg-surface-dark border border-border-dark rounded-xl px-4 py-3.5 text-white placeholder:text-text-secondary min-h-[140px] resize-none focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                </label>

                <div className="flex flex-col gap-3 mt-4">
                    <button 
                        type="submit"
                        className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2"
                    >
                        <span>Save & Continue</span>
                        <ArrowRight size={18} />
                    </button>
                    <button 
                        type="button"
                        onClick={() => onChangeView(ViewState.DASHBOARD)}
                        className="w-full py-3.5 bg-transparent text-text-secondary hover:text-white font-medium transition-colors"
                    >
                        Skip for now
                    </button>
                </div>
            </form>
        </div>
      </main>
    </div>
  );
};
