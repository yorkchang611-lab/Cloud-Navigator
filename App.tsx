
import React, { useState } from 'react';
import { UserRole } from './types';
import DoctorView from './components/DoctorView';
import CoordinatorView from './components/CoordinatorView';
import AgencyView from './components/AgencyView';
import { Layout } from './components/Layout';
import { Heart, ShieldCheck, Smartphone, Lock, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.DOCTOR);
  const [activeTab, setActiveTab] = useState('home');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const phone = formData.get('phone') as string;
    
    if (phone === '112') {
      setUserRole(UserRole.COORDINATOR);
    } else if (phone === '113') {
      setUserRole(UserRole.AGENCY);
    } else {
      setUserRole(UserRole.DOCTOR);
    }
    
    setIsLoggedIn(true);
    setActiveTab('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(UserRole.DOCTOR);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-brand-deep flex flex-col items-center justify-center p-8 text-white">
        <div className="w-full max-w-sm space-y-10 animate-in fade-in zoom-in-95 duration-700">
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-white p-5 rounded-[2rem] shadow-2xl"><Heart className="text-brand-deep fill-brand-deep" size={56} /></div>
            <div className="text-center">
               <h1 className="text-4xl font-black tracking-tighter">Pilot Cloud</h1>
               <p className="text-brand-light font-black text-[10px] uppercase tracking-[0.4em]">领航学术合规云系统</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] p-8">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative group">
                <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                <input name="phone" type="tel" placeholder="111医生 | 112统筹 | 113执行" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-brand-light transition-all" required />
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                <input name="password" type="password" placeholder="请输入密码" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white focus:outline-none focus:border-brand-light transition-all" required />
              </div>
              <button type="submit" className="w-full py-4 bg-white text-brand-deep rounded-2xl font-black text-sm shadow-xl active:scale-95 flex items-center justify-center gap-2">进入系统 <ArrowRight size={16} /></button>
            </form>
          </div>
          <div className="flex items-center justify-center gap-2 text-white/40 text-[10px] font-black uppercase tracking-widest">
            <ShieldCheck size={14} /> 银行级合规加密系统
          </div>
        </div>
      </div>
    );
  }

  // 大屏桌面端逻辑 (统筹与执行)
  if (userRole === UserRole.COORDINATOR) return <CoordinatorView onLogout={handleLogout} />;
  if (userRole === UserRole.AGENCY) return <AgencyView onLogout={handleLogout} />;

  // 移动端逻辑 (医生)
  return (
    <Layout currentRole={userRole} onResetRole={handleLogout} activeTab={activeTab} onTabChange={setActiveTab}>
      <DoctorView activeTab={activeTab} onLogout={handleLogout} />
    </Layout>
  );
};

export default App;
