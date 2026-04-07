import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ROLES, MOCK_USER } from './lib/mockData';
import { cn } from './lib/utils';
import { LogOut, Bell, User } from 'lucide-react';
import CustomCursor from './components/CustomCursor';

// Dashboards
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import PharmacistDashboard from './components/PharmacistDashboard';
import ReceptionistDashboard from './components/ReceptionistDashboard';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedRole = localStorage.getItem('healthhub_role');
    if (savedRole) {
      setCurrentRole(savedRole);
    }
    // Simulate initial load
    setTimeout(() => setIsLoading(false), 800);
  }, []);

  const handleLogin = (role: string) => {
    localStorage.setItem('healthhub_role', role);
    setCurrentRole(role);
  };

  const handleLogout = () => {
    localStorage.removeItem('healthhub_role');
    setCurrentRole(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-navy-900">
        <div className="w-16 h-16 border-4 border-teal-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-900 relative overflow-hidden text-white font-sans">
      <CustomCursor />
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 dot-grid opacity-30"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-teal-500/20 blur-[120px] orb-1"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-500/20 blur-[120px] orb-2"></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-indigo-500/20 blur-[100px] orb-3"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {!currentRole ? (
            <LoginScreen key="login" onLogin={handleLogin} />
          ) : (
            <DashboardLayout key="dashboard" role={currentRole} onLogout={handleLogout}>
              {currentRole === 'patient' && <PatientDashboard />}
              {currentRole === 'doctor' && <DoctorDashboard />}
              {currentRole === 'pharmacist' && <PharmacistDashboard />}
              {currentRole === 'receptionist' && <ReceptionistDashboard />}
              {currentRole === 'admin' && <AdminDashboard />}
            </DashboardLayout>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function LoginScreen({ onLogin }: { onLogin: (role: string) => void }) {
  const [selectedRole, setSelectedRole] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex-1 flex items-center justify-center p-4"
    >
      <div className="glass-panel w-full max-w-md p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 shimmer-bg"></div>
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold mb-2 flex items-center justify-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-violet-500 flex items-center justify-center animate-pulse">
              <span className="w-3 h-3 bg-white rounded-full"></span>
            </span>
            HealthHub
          </h1>
          <p className="text-white/60 text-sm">Multi-Clinic Digital Health Platform</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm text-white/80 font-medium">Select Role</label>
            <div className="flex flex-wrap gap-2">
              {ROLES.map(role => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRole(role.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                    selectedRole === role.id 
                      ? "bg-teal-400 text-navy-900 shadow-[0_0_15px_rgba(0,212,170,0.4)]" 
                      : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/5"
                  )}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input 
                type="email" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-teal-400 transition-colors"
                placeholder=" "
                required
              />
              <label htmlFor="email" className="absolute left-4 top-4 text-white/50 text-sm transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-teal-400 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:top-2">
                Email Address
              </label>
            </div>
            <div className="relative">
              <input 
                type="password" 
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-teal-400 transition-colors"
                placeholder=" "
                required
              />
              <label htmlFor="password" className="absolute left-4 top-4 text-white/50 text-sm transition-all peer-focus:text-xs peer-focus:top-2 peer-focus:text-teal-400 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:top-2">
                Password
              </label>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-400 to-teal-500 text-navy-900 font-bold font-heading relative overflow-hidden group"
          >
            <span className="relative z-10">Sign In</span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
          </button>
        </form>

        <div className="mt-8 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
            Powered by multi-clinic tenancy
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function DashboardLayout({ children, role, onLogout }: { children: React.ReactNode, role: string, onLogout: () => void }) {
  const user = MOCK_USER[role as keyof typeof MOCK_USER];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col h-screen overflow-hidden"
    >
      {/* Header */}
      <header className="glass-panel border-b border-white/10 px-6 py-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-violet-500 flex items-center justify-center">
            <span className="w-3 h-3 bg-white rounded-full"></span>
          </div>
          <div>
            <h2 className="font-heading font-bold text-lg leading-tight">HealthHub</h2>
            <p className="text-xs text-white/50">{user.clinic}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full hover:bg-white/10 transition-colors relative">
            <Bell className="w-5 h-5 text-white/70" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-coral-400 rounded-full border border-navy-900"></span>
          </button>
          
          <div className="flex items-center gap-3 pl-4 border-l border-white/10">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-teal-400 capitalize">{role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <User className="w-5 h-5 text-white/70" />
            </div>
            <button 
              onClick={onLogout}
              className="p-2 ml-2 rounded-full hover:bg-coral-500/20 hover:text-coral-400 transition-colors text-white/50"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 z-10">
        <div className="max-w-7xl mx-auto h-full">
          {children}
        </div>
      </main>
    </motion.div>
  );
}
