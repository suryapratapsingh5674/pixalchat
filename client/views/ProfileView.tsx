import React from 'react';
import { useUser } from '../context/UserContext';

export const ProfileView: React.FC = () => {
  const { user } = useUser();

  return (
    <div className="flex flex-1 justify-center p-6 md:p-10 overflow-y-auto w-full">
      <div className="flex flex-col lg:flex-row w-full max-w-6xl gap-6">
        {/* Left Column: Card */}
        <aside className="w-full lg:w-1/3 flex flex-col gap-6">
            <div className="bg-surface-dark rounded-2xl p-8 shadow-sm border border-border-dark">
                <div className="flex flex-col items-center text-center gap-4">
                    <div className="relative">
                        <div 
                            className="h-32 w-32 rounded-full bg-cover bg-center ring-4 ring-background-dark"
                            style={{ backgroundImage: `url('${user.avatar}')` }}
                        />
                        <span className="absolute bottom-2 right-2 h-5 w-5 rounded-full bg-green-500 border-4 border-surface-dark"></span>
                    </div>
                    
                    <div>
                        <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                        <p className="text-text-secondary">{user.handle}</p>
                        <p className="text-gray-400 mt-3 text-sm leading-relaxed">{user.bio || "No bio yet."}</p>
                    </div>

                    <div className="flex w-full gap-3 pt-2">
                        <button className="flex-1 bg-surface-hover hover:bg-[#352d5a] text-white py-2.5 rounded-xl font-bold text-sm transition-colors">
                            Edit Profile
                        </button>
                        <button className="flex-1 bg-primary hover:bg-primary-hover text-white py-2.5 rounded-xl font-bold text-sm transition-colors">
                            Share
                        </button>
                    </div>
                </div>

                <div className="flex gap-4 mt-8 pt-6 border-t border-border-dark">
                     <div className="flex-1 bg-background-dark rounded-xl p-4 border border-border-dark">
                        <p className="text-2xl font-bold text-white">1,204</p>
                        <p className="text-xs text-text-secondary font-medium uppercase tracking-wider mt-1">Followers</p>
                     </div>
                     <div className="flex-1 bg-background-dark rounded-xl p-4 border border-border-dark">
                        <p className="text-2xl font-bold text-white">450</p>
                        <p className="text-xs text-text-secondary font-medium uppercase tracking-wider mt-1">Following</p>
                     </div>
                </div>
            </div>
        </aside>

        {/* Right Column: Content */}
        <section className="w-full lg:w-2/3 flex flex-col gap-6">
             <div className="bg-surface-dark rounded-2xl shadow-sm border border-border-dark min-h-[500px]">
                <div className="flex border-b border-border-dark px-6">
                    {['Mutuals', 'Interests', 'Media'].map((tab, i) => (
                        <button 
                            key={tab}
                            className={`py-4 px-6 font-bold text-sm border-b-[3px] transition-colors ${i === 0 ? 'border-primary text-white' : 'border-transparent text-text-secondary hover:text-white'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="p-2">
                    {[
                        { name: 'Alex Chen', handle: '@alexc', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQCE6du205RCtHvgXDLdofOfGXuQeytfGSDtTi4sfUdQ0qyzoVQ4CYh2ERNN6Ypo_Gjq1SW7eRul3PTOjHEADxr8zDW3vriM_JT6NAO1nkKmjILX5Qwc3BxWA2mEj-r3oFX_9TowohoA6JGM3LiDvmxby0mNvm88VdeloflnJ4BnSaWLrKpkJH3slLh5jzeIAOhejKT26HsQUZ8MpCkA0Hv7_6WFMp3IjhCiXWVzg77_vFPAxvzgxd8kK1-un5s-yR-GeMymUjkP-G', isFollowing: false },
                        { name: 'Mia Rodriguez', handle: '@miarod', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjq0QtMVq3YJQLSv7NSGY1Dm-y2NMsKF4rttV6RtJpBGD2aTl71L9N03znmBiDiOZc93ZsrymK6IVxud11LKrfSf5U_vr2sWbcg0TdMdT-4yr7SvxP_SJUntHUl-Z3eZ2xj4m515dYEzHREgSgZw3ZdOm4lKEw2YRQjOiI02CbsaAazXcm-_CnwLAHKj9lF6Lb8MC7Jr-9su3i9XUfb78AjcmPfGGMSttRIG9zPNP9Pz2YA4eNN2TWxoj-QjD5kbBg41pDqjYtuhOA', isFollowing: true },
                        { name: 'David Kim', handle: '@dkim', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvdOStY7rhH9YDfb3uFODfHYSJYhPviVhnRKTrh-VjMDUgUhxdQB7vAHMMjVcwLl-dOQYqffSWo2wn3bKss0MxOF2K9WwRc4bw_7SMQbNtcaFk2SITEj8qTEITa_wMV1yxHeMJtX7UEhcUmTa7mYJCMo4ASInYqIIhp7mtZMeypObrujw5CCNPcQekntX9sfFOLuCiRuwRWfOzXbihs4K0LeI9SkJbnZhi76hruPMm-vECIylCwKgh265bk5vqk9OSocjcEoaXdiG_', isFollowing: false },
                        { name: 'Sophia Patel', handle: '@sophiap', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRAfPB83sPPfBz0XRVgYIf_bX724dJOl8ldbdIR3oGvsLV_eY08WxSDKQZw0WzhZtH4fzvrBb78EZTMc3exEren_h77HiMIYls2nX_QjRkU4Md1UGFbjj1i4Q9grrcZFCkesNqMkJlNmgjg9IC7MKEv2Aszu-KBir68m-RH81o0nn3CspqPmDsLttZGAZzrHVJ3sVJj4MCAv_g5YGPVz7KDzoctUwWyyCoF2QjOD92SI6quskVSSlpfJl1JjI0IkCEBH085cp6gx8M', isFollowing: true },
                    ].map((person, i) => (
                        <div key={i} className="flex items-center justify-between p-4 hover:bg-surface-hover/50 rounded-xl transition-colors">
                            <div className="flex items-center gap-4">
                                <div 
                                    className="h-14 w-14 rounded-full bg-cover bg-center"
                                    style={{ backgroundImage: `url('${person.avatar}')` }}
                                />
                                <div>
                                    <p className="font-bold text-white">{person.name}</p>
                                    <p className="text-text-secondary text-sm">{person.handle}</p>
                                </div>
                            </div>
                            <button className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                                person.isFollowing 
                                ? 'bg-primary text-white hover:bg-primary-hover'
                                : 'bg-surface-hover text-white hover:bg-[#352d5a]'
                            }`}>
                                {person.isFollowing ? 'Unfollow' : 'Follow'}
                            </button>
                        </div>
                    ))}
                </div>
             </div>
        </section>
      </div>
    </div>
  );
};
