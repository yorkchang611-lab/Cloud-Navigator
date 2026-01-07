
import React from 'react';
import { UserRole } from '../types';
import { 
  Home, 
  BarChart3, 
  Settings
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentRole: UserRole;
  onResetRole: () => void;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentRole, 
  activeTab = 'home',
  onTabChange 
}) => {
  // Fix: Property 'EXECUTION' does not exist on type 'typeof UserRole'. Use 'AGENCY' instead based on types.ts.
  const isMobile = currentRole === UserRole.DOCTOR || currentRole === UserRole.AGENCY;

  return (
    <div className="min-h-screen flex flex-col bg-brand-deep">
      {/* 顶部状态栏 */}
      <div className="bg-brand-deep h-10 w-full flex justify-between items-center px-6 text-white text-[11px] font-medium sticky top-0 z-[60]">
        <span>16:04</span>
        <div className="flex gap-2 items-center">
          <div className="flex gap-0.5 items-end">
            <div className="w-0.5 h-1 bg-white"></div>
            <div className="w-0.5 h-2 bg-white"></div>
            <div className="w-0.5 h-3 bg-white"></div>
            <div className="w-0.5 h-3.5 bg-white/40"></div>
          </div>
          <span>5G</span>
          <div className="w-6 h-3 border border-white/50 rounded-sm relative p-[1px]">
            <div className="h-full bg-white w-[90%] rounded-[1px]"></div>
          </div>
        </div>
      </div>

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {children}
      </main>

      {/* 底部导航 */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 h-20 flex items-center justify-around z-50 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          <button 
            onClick={() => onTabChange?.('home')}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'home' ? 'text-brand-deep' : 'text-slate-400'}`}
          >
            <Home size={22} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Cloud Nav</span>
          </button>
          
          <button 
            onClick={() => onTabChange?.('stats')}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'stats' ? 'text-brand-deep' : 'text-slate-400'}`}
          >
            <BarChart3 size={22} strokeWidth={activeTab === 'stats' ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Statistics</span>
          </button>
          
          <button 
            onClick={() => onTabChange?.('profile')}
            className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'profile' ? 'text-brand-deep' : 'text-slate-400'}`}
          >
            <Settings size={22} strokeWidth={activeTab === 'profile' ? 2.5 : 2} />
            <span className="text-[10px] font-bold">Settings</span>
          </button>
        </nav>
      )}
    </div>
  );
};
