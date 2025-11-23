import React from 'react';
import { ViewState } from '../types';
import { Mail, Lock, Eye, EyeOff, MessageSquare } from 'lucide-react';

interface LoginViewProps {
  onChangeView: (view: ViewState) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onChangeView }) => {
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col bg-background-dark overflow-hidden">
      <div className="flex flex-1 justify-center items-center p-4 sm:p-6 md:p-8 h-full">
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-6xl w-full mx-auto bg-surface-dark rounded-2xl shadow-2xl shadow-black/50 overflow-hidden h-[800px] max-h-full">
          
          {/* Visual Panel */}
          <div className="relative hidden md:flex flex-col items-center justify-center p-8 lg:p-12 bg-surface-hover order-last md:order-first">
            <div 
              className="w-full h-full bg-center bg-no-repeat bg-cover aspect-square rounded-xl opacity-80"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_47EGZWeOypcLhDFjUzrBjyq4f4Zm4xEcdjzpxzxOHgmpkM4GQghyp4ggZcht6c3Xqo93y603zog24XSrG0bnE10_gFazrbvoqGVc_N_2J5ezNXrKtxSHpWLl2ym-k1N0he5C7J3O5B8E_Owk12ebLqAaV9sN6LEAtNew6hu_9W1_6DKotpOQYSCL0KSSlxGhudvZOD0k6XrHpBdpyNrMgVNm71GTI10aioxN1W_6RnPgGP_DWS6PqqVLah5Fv3FXxZWomEinTtar")' }}
            />
            <div className="absolute bottom-12 left-0 right-0 text-center text-white p-4">
              <h2 className="text-3xl font-bold mb-2">Your Conversations,</h2>
              <p className="text-3xl font-bold text-text-secondary">Pixel Perfect.</p>
            </div>
          </div>

          {/* Form Panel */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-14 bg-background-dark">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary p-3 rounded-xl text-white shadow-lg shadow-primary/20">
                <MessageSquare size={28} fill="currentColor" />
              </div>
              <h2 className="text-2xl font-bold text-white">PixelChat</h2>
            </div>

            <h1 className="text-white text-3xl font-bold leading-tight pb-2">Welcome Back!</h1>
            <p className="text-text-secondary mb-8">Enter your credentials to access your account.</p>

            <div className="flex mb-6 bg-surface-hover p-1.5 rounded-xl">
              <button className="flex-1 py-2.5 text-sm font-semibold rounded-lg bg-primary text-white shadow-sm transition-all">
                Log In
              </button>
              <button 
                onClick={() => onChangeView(ViewState.CREATE_PROFILE)}
                className="flex-1 py-2.5 text-sm font-semibold rounded-lg text-text-secondary hover:text-white transition-all"
              >
                Sign Up
              </button>
            </div>

            <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); onChangeView(ViewState.DASHBOARD); }}>
              <label className="flex flex-col w-full gap-2">
                <span className="text-white text-sm font-medium">Email</span>
                <div className="relative flex items-center">
                  <Mail className="absolute left-4 text-text-secondary" size={20} />
                  <input 
                    type="email" 
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-surface-dark border border-border-dark text-white placeholder:text-text-secondary pl-12 pr-4 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
              </label>

              <label className="flex flex-col w-full gap-2">
                <span className="text-white text-sm font-medium">Password</span>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 text-text-secondary" size={20} />
                  <input 
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full rounded-xl bg-surface-dark border border-border-dark text-white placeholder:text-text-secondary pl-12 pr-12 py-3.5 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-text-secondary hover:text-white focus:outline-none"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </label>

              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-primary hover:text-primary-hover">Forgot Password?</a>
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 mt-2 text-base font-bold text-white rounded-xl bg-primary hover:bg-primary-hover shadow-lg shadow-primary/25 transition-all duration-200"
              >
                Log In
              </button>

              <div className="relative flex items-center my-4">
                <div className="flex-grow border-t border-border-dark"></div>
                <span className="flex-shrink mx-4 text-xs font-medium text-text-secondary">OR CONTINUE WITH</span>
                <div className="flex-grow border-t border-border-dark"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button type="button" className="flex items-center justify-center gap-3 px-6 py-3 bg-surface-dark hover:bg-surface-hover border border-border-dark rounded-xl text-white transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg"><path d="M21.35 11.1H12.18V13.83H18.69C18.36 17.64 15.19 19.27 12.19 19.27C8.36 19.27 5 16.25 5 12C5 7.9 8.2 4.73 12.2 4.73C15.29 4.73 17.1 6.7 17.1 6.7L19 4.72C19 4.72 16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12C2.03 17.05 6.16 22 12.25 22C17.6 22 21.5 18.33 21.5 12.91C21.5 11.76 21.35 11.1 21.35 11.1V11.1Z" fill="currentColor"/></svg>
                  Google
                </button>
                <button type="button" className="flex items-center justify-center gap-3 px-6 py-3 bg-surface-dark hover:bg-surface-hover border border-border-dark rounded-xl text-white transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
                  GitHub
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};