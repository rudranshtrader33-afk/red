import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { 
  BookOpen, 
  Target, 
  FileText, 
  CheckSquare, 
  Zap, 
  Plus,
  User,
  Layout,
  ShieldAlert,
  Users,
  Lock,
  Brain,
  Sword,
  Menu,
  X
} from 'lucide-react';
import TradeJournal from './components/TradeJournal';
import AddTradeForm from './components/AddTradeForm';
import EditTradeForm from './components/EditTradeForm';
import Strategies from './components/Strategies';
import TradeCalendar from './components/TradeCalendar';
import Notes from './components/Notes';
import DailyReflectionView from './components/DailyReflection';
import Tasks from './components/Tasks';
import Upgrade from './components/Upgrade';
import Login from './components/Login';
import OwnerDashboard from './components/OwnerDashboard';
import WeeklyChallenges from './components/WeeklyChallenges';
import Blueprints from './components/Blueprints';
import Community from './components/Community';
import Landing from './components/Landing';
import ExtremeTeacher from './components/ExtremeTeacher';
import SoloLeveling from './components/SoloLeveling';
import { SoloLevelingStatus } from './types';

export const RudraLogo = ({ size = 40, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={`shrink-0 ${className}`}
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M12 22V10M12 10L16 14M12 10L8 14" />
    <path d="M4 4C4 4 4 10 12 10C20 10 20 4 20 4" />
    <path d="M2 2L4 4" />
    <path d="M22 2L20 4" />
    <path d="M12 2V6" />
  </svg>
);

const NavItem = ({ to, icon: Icon, label, locked, badge, disabled, onClick }: { to: string, icon: any, label: string, locked: boolean, badge?: string, disabled?: boolean, onClick?: React.MouseEventHandler<HTMLAnchorElement> }) => {
  const location = useLocation();
  const active = location.pathname === to;
  
  return (
    <Link
      to={disabled ? "#" : to}
      onClick={disabled ? (e) => e.preventDefault() : onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        active 
          ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20 font-semibold' 
          : disabled ? 'opacity-30 grayscale cursor-not-allowed' : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
      }`}
    >
      <div className="relative">
        <Icon size={20} className={active ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'} />
        {locked && (
          <div className="absolute -top-1 -right-1 bg-zinc-950 p-0.5 rounded-full border border-zinc-800">
            <Lock size={8} className="text-zinc-600" />
          </div>
        )}
      </div>
      <span className="text-sm tracking-wide flex-1">{label}</span>
      {badge && <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${active ? 'bg-white/20 text-white' : 'bg-orange-600/10 text-orange-500'} uppercase tracking-widest`}>{badge}</span>}
      {(locked || disabled) && !active && <Lock size={12} className="text-zinc-800 group-hover:text-zinc-600" />}
    </Link>
  );
};

const MobileBottomNav = ({ isLocked, soloLocked }: { isLocked: boolean, soloLocked: boolean }) => {
  const location = useLocation();
  const navItems = [
    { to: '/solo-leveling', icon: Sword, label: 'Solo', disabled: false },
    { to: '/journal', icon: BookOpen, label: 'Journal', disabled: soloLocked || isLocked },
    { to: '/teacher', icon: Brain, label: 'AI Link', disabled: soloLocked || isLocked },
    { to: '/strategies', icon: Target, label: 'Edge', disabled: soloLocked || isLocked },
    { to: '/menu', icon: Menu, label: 'More', disabled: false }
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[100] bg-zinc-950/80 backdrop-blur-xl border-t border-zinc-900 px-2 py-3">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.to || (item.to === '/menu' && !navItems.some(n => n.to === location.pathname && n.to !== '/menu'));
          return (
            <Link
              key={item.to}
              to={item.disabled ? '#' : item.to}
              onClick={item.disabled ? (e) => e.preventDefault() : undefined}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all ${
                active ? 'text-orange-500' : item.disabled ? 'text-zinc-800' : 'text-zinc-500'
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 2} />
              <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

const AppContent = () => {
  const location = useLocation();
  const [session, setSession] = useState<{email: string, role: 'user' | 'admin'} | null>(() => {
    const saved = localStorage.getItem('rudra_session_data');
    return saved ? JSON.parse(saved) : null;
  });

  const [soloStatus, setSoloStatus] = useState<SoloLevelingStatus>(() => {
    const saved = localStorage.getItem('rudra_solo_leveling');
    return saved ? JSON.parse(saved) : {
      level: 1,
      exp: 0,
      rank: 'Rank E: Novice',
      isLocked: false,
      disciplinedDays: 0,
      lastUpdate: new Date().toISOString(),
      dailyQuests: {
        journalCompleted: false,
        checklistFollowed: false,
        reportSubmitted: false,
        rulesAdhered: false,
        emotionsCalm: false,
        noOvertrading: false
      },
      punishmentActive: false
    };
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const saved = localStorage.getItem('rudra_solo_leveling');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (JSON.stringify(parsed) !== JSON.stringify(soloStatus)) {
          setSoloStatus(parsed);
        }
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [soloStatus]);

  const handleLogin = (email: string) => {
    const role: 'user' | 'admin' = email.toLowerCase() === 'rudranshtrader33@gmail.com' ? 'admin' : 'user';
    const data = { email, role };
    localStorage.setItem('rudra_session_data', JSON.stringify(data));
    setSession(data);
  };

  const handleLogout = () => {
    localStorage.removeItem('rudra_session_data');
    setSession(null);
  };

  const isAdmin = session?.role === 'admin';
  const isLocked = !session;
  const soloLocked = soloStatus.isLocked && !isAdmin;

  const NavGroup = ({ mobile = false }) => (
    <div className={`space-y-1 ${mobile ? 'px-2' : ''}`}>
      <NavItem to="/solo-leveling" icon={Sword} label="Solo Leveling™" locked={false} badge={soloStatus.rank.split(':')[1].trim()} />
      
      <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-4 mb-4 mt-8">Disciplined Execution</div>
      <NavItem to="/add-trade" icon={Plus} label="New Trade" locked={isLocked} disabled={soloLocked} />
      <NavItem to="/journal" icon={BookOpen} label="Journal" locked={isLocked} disabled={soloLocked} />
      <NavItem to="/strategies" icon={Target} label="Edge Engine" locked={isLocked} disabled={soloLocked} />
      
      <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-4 mb-4 mt-8">Neural Systems</div>
      <NavItem to="/teacher" icon={Brain} label="Extreme Teacher" locked={isLocked} badge="NEURAL" disabled={soloLocked} />
      <NavItem to="/report" icon={FileText} label="Daily Reflection" locked={isLocked} disabled={soloLocked} />
      
      <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-4 mb-4 mt-8">Blueprints</div>
      <NavItem to="/blueprints" icon={Layout} label="Roadmap" locked={isLocked} disabled={soloLocked} />
      <NavItem to="/tasks" icon={CheckSquare} label="Tasks" locked={isLocked} disabled={soloLocked} />
      
      <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em] px-4 mb-4 mt-8">Global Access</div>
      <NavItem to="/community" icon={Users} label="Community" locked={false} />
      <NavItem to="/upgrade" icon={Zap} label="Upgrade Pro" locked={false} />

      {isAdmin && (
        <>
          <div className="text-[10px] font-bold text-orange-600 uppercase tracking-[0.2em] px-4 mb-4 mt-8">Owner Panel</div>
          <NavItem to="/owner" icon={ShieldAlert} label="Admin Console" locked={false} />
        </>
      )}
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route 
        path="/login" 
        element={!session ? <Login onLogin={handleLogin} deviceId="DEV_RUDRA" /> : <Navigate to="/journal" />} 
      />
      <Route 
        path="/*" 
        element={
          <div className="min-h-screen flex flex-col lg:flex-row bg-zinc-950 text-zinc-100 selection:bg-orange-600/30">
            {/* Desktop Sidebar */}
            <aside className="w-72 hidden lg:flex flex-col bg-zinc-950 border-r border-zinc-800 h-screen sticky top-0 overflow-y-auto no-scrollbar">
              <div className="p-8 pb-4">
                <Link to="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                  <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center text-orange-500 shadow-xl shadow-orange-900/10">
                    <RudraLogo size={32} />
                  </div>
                  <div>
                    <h1 className="text-xl font-black leading-none tracking-tighter text-white italic">RUDRA</h1>
                    <p className="text-[9px] font-bold text-orange-600 uppercase tracking-[0.2em] mt-1">Extreme Journal</p>
                  </div>
                </Link>
              </div>

              <div className="flex-1 px-4 py-6">
                <NavGroup />
              </div>

              <div className="p-4 mt-auto border-t border-zinc-900 bg-zinc-900/20">
                <div className="flex items-center gap-2 mb-6 px-2">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400">
                    {isLocked ? <Lock size={14} /> : <User size={16} />}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{isLocked ? 'Restricted' : 'Verified Pro'}</p>
                    <p className="text-[10px] text-zinc-500 uppercase font-black">{soloStatus.rank}</p>
                  </div>
                </div>
                {!isLocked ? (
                  <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-red-500/70 hover:text-red-500 hover:bg-zinc-800 transition-colors text-xs font-black uppercase tracking-widest">
                    Terminate Session
                  </button>
                ) : (
                  <Link to="/login" className="w-full flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition-colors text-xs font-black uppercase tracking-widest italic">
                    Verify Credentials
                  </Link>
                )}
              </div>
            </aside>

            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-[110] bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-900 px-6 py-4 flex justify-between items-center">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-8 h-8 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-orange-500">
                  <RudraLogo size={20} />
                </div>
                <h1 className="text-sm font-black tracking-tighter text-white italic">RUDRA</h1>
              </Link>
            </header>

            <main className="flex-1 min-h-screen overflow-y-auto pb-24 lg:pb-0">
              <div className="max-w-6xl mx-auto p-4 md:p-8 lg:p-12">
                {soloLocked && location.pathname !== '/solo-leveling' && location.pathname !== '/menu' && (
                  <div className="mb-8 p-6 bg-red-600/10 border border-red-600/20 rounded-[1.5rem] flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
                     <div className="flex items-center gap-4">
                        <ShieldAlert className="text-red-600" size={32} />
                        <div>
                           <p className="text-lg font-black italic tracking-tighter text-white uppercase">SYSTEM LOCKED: DISCIPLINE FAILURE</p>
                           <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Complete the backtesting punishment to regain access.</p>
                        </div>
                     </div>
                     <Link to="/solo-leveling" className="bg-red-600 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-red-900/40 w-full md:w-auto text-center">Open Protocol</Link>
                  </div>
                )}

                <Routes>
                  <Route path="/community" element={<Community />} />
                  <Route path="/upgrade" element={<Upgrade />} />
                  <Route path="/solo-leveling" element={<SoloLeveling />} />
                  <Route path="/menu" element={
                    <div className="lg:hidden fixed inset-0 z-[120] bg-zinc-950 overflow-y-auto pb-24">
                      <div className="p-6 border-b border-zinc-900 flex justify-between items-center bg-zinc-950 sticky top-0 z-10">
                        <h2 className="text-xl font-black italic text-white uppercase tracking-tighter">Terminal Command</h2>
                        <button onClick={() => window.history.back()} className="p-2 text-zinc-500"><X size={24}/></button>
                      </div>
                      <div className="p-4">
                        <NavGroup mobile />
                        <div className="mt-8 pt-8 border-t border-zinc-900">
                          {!isLocked ? (
                            <button onClick={handleLogout} className="w-full py-4 rounded-xl bg-red-600/10 text-red-500 font-black text-xs uppercase tracking-widest border border-red-900/20">Terminate Session</button>
                          ) : (
                            <Link to="/login" className="w-full block text-center py-4 rounded-xl bg-orange-600 text-white font-black text-xs uppercase tracking-widest">Verify Credentials</Link>
                          )}
                        </div>
                      </div>
                    </div>
                  } />
                  
                  <Route path="/journal" element={<ProtectedRoute session={session}><TradeJournal /></ProtectedRoute>} />
                  <Route path="/teacher" element={<ProtectedRoute session={session}><ExtremeTeacher /></ProtectedRoute>} />
                  <Route path="/add-trade" element={<ProtectedRoute session={session}><AddTradeForm /></ProtectedRoute>} />
                  <Route path="/edit-trade/:id" element={<ProtectedRoute session={session}><EditTradeForm /></ProtectedRoute>} />
                  <Route path="/strategies" element={<ProtectedRoute session={session}><Strategies /></ProtectedRoute>} />
                  <Route path="/calendar" element={<ProtectedRoute session={session}><TradeCalendar /></ProtectedRoute>} />
                  <Route path="/notes" element={<ProtectedRoute session={session}><Notes /></ProtectedRoute>} />
                  <Route path="/report" element={<ProtectedRoute session={session}><DailyReflectionView /></ProtectedRoute>} />
                  <Route path="/tasks" element={<ProtectedRoute session={session}><Tasks /></ProtectedRoute>} />
                  <Route path="/blueprints" element={<ProtectedRoute session={session}><Blueprints /></ProtectedRoute>} />
                  <Route path="/challenges" element={<ProtectedRoute session={session}><WeeklyChallenges /></ProtectedRoute>} />
                  
                  {isAdmin && <Route path="/owner" element={<OwnerDashboard />} />}
                  <Route path="*" element={<Navigate to="/journal" />} />
                </Routes>
              </div>
            </main>

            <MobileBottomNav isLocked={isLocked} soloLocked={soloLocked} />

            {!isLocked && !soloLocked && location.pathname !== '/teacher' && location.pathname !== '/menu' && (
              <Link to="/teacher" className="fixed bottom-24 lg:bottom-12 right-6 lg:right-12 z-[70] group animate-in fade-in zoom-in duration-500">
                <div className="relative">
                  <div className="absolute inset-0 bg-orange-600 blur-2xl opacity-40 group-hover:opacity-100 transition-opacity rounded-full animate-pulse"></div>
                  <div className="relative w-14 h-14 lg:w-16 lg:h-16 bg-orange-600 text-white rounded-2xl lg:rounded-[1.8rem] flex items-center justify-center shadow-2xl shadow-orange-900/40 transform group-hover:-translate-y-2 transition-transform duration-300">
                    <Brain size={28} />
                  </div>
                </div>
              </Link>
            )}
          </div>
        } 
      />
    </Routes>
  );
};

const App = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

const ProtectedRoute = ({ children, session }: { children?: React.ReactNode, session: any }) => {
  if (!session) return <Navigate to="/login" />;
  return <>{children}</>;
};

export default App;