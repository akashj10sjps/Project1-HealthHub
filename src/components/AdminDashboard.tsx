import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MOCK_USER, MOCK_STAFF, MOCK_AUDIT_LOGS } from '../lib/mockData';
import { Users, Activity, DollarSign, Calendar, ShieldCheck, ShieldAlert, Settings, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

const TABS = ['Overview', 'Staff Management', 'Consent & Audit Log', 'Clinic Settings'];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const user = MOCK_USER.admin;

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex overflow-x-auto pb-2 hide-scrollbar">
        <div className="flex space-x-2 glass-panel p-1 rounded-2xl">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap relative",
                activeTab === tab ? "text-teal-400" : "text-white/70 hover:text-white hover:bg-white/5"
              )}
            >
              {tab}
              {activeTab === tab && (
                <motion.div 
                  layoutId="activeTabAdmin"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-400 rounded-full shadow-[0_0_10px_rgba(0,212,170,0.5)]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1"
      >
        {activeTab === 'Overview' && <OverviewTab />}
        {activeTab === 'Staff Management' && <StaffTab />}
        {activeTab === 'Consent & Audit Log' && <AuditTab />}
        {activeTab === 'Clinic Settings' && <SettingsTab />}
      </motion.div>
    </div>
  );
}

function OverviewTab() {
  const stats = [
    { label: 'Total Patients', value: 1248, icon: Users, color: 'text-teal-400', bg: 'bg-teal-400/20' },
    { label: 'Appointments Today', value: 42, icon: Calendar, color: 'text-violet-400', bg: 'bg-violet-400/20' },
    { label: 'Active Doctors', value: 8, icon: Activity, color: 'text-amber-400', bg: 'bg-amber-400/20' },
    { label: 'Revenue This Month', value: 45200, icon: DollarSign, color: 'text-green-400', bg: 'bg-green-400/20', isCurrency: true },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 rounded-3xl"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg)}>
                <stat.icon className={cn("w-6 h-6", stat.color)} />
              </div>
            </div>
            <p className="text-white/60 text-sm mb-1">{stat.label}</p>
            <div className="text-3xl font-heading font-bold">
              {stat.isCurrency ? '$' : ''}
              <CountUp end={stat.value} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-3xl min-h-[300px] flex flex-col items-center justify-center">
          <p className="text-white/50 mb-4">Patient Demographics Chart</p>
          <div className="w-48 h-48 rounded-full border-[16px] border-white/5 border-t-teal-400 border-r-violet-400 border-b-amber-400 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-bold text-xl">100%</span>
            </div>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-3xl min-h-[300px] flex flex-col items-center justify-center">
          <p className="text-white/50 mb-4">Revenue Trend Chart</p>
          <div className="w-full h-48 flex items-end justify-between gap-2 px-8">
            {[40, 60, 45, 80, 65, 90, 100].map((h, i) => (
              <div key={i} className="w-full bg-gradient-to-t from-teal-500/20 to-teal-400 rounded-t-lg" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StaffTab() {
  return (
    <div className="glass-panel p-6 rounded-3xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-heading font-bold text-xl">Staff Management</h3>
        <button className="px-4 py-2 bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold rounded-xl transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Staff
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-white/50 text-sm">
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Role</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {MOCK_STAFF.map(staff => (
              <tr key={staff.id} className="hover:bg-white/5 transition-colors">
                <td className="py-4">
                  <p className="font-medium">{staff.name}</p>
                  <p className="text-xs text-white/50">{staff.id}</p>
                </td>
                <td className="py-4">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium border border-white/10">
                    {staff.role}
                  </span>
                </td>
                <td className="py-4">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit",
                    staff.status === 'Active' ? "text-green-400" : "text-white/50"
                  )}>
                    <span className={cn("w-1.5 h-1.5 rounded-full", staff.status === 'Active' ? "bg-green-400" : "bg-white/30")}></span>
                    {staff.status}
                  </span>
                </td>
                <td className="py-4 text-right">
                  <button className="text-teal-400 hover:underline text-sm font-medium">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AuditTab() {
  return (
    <div className="glass-panel p-6 rounded-3xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-heading font-bold text-xl">Consent & Audit Log</h3>
        <div className="flex gap-2">
          <select className="bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:border-teal-400">
            <option value="all">All Roles</option>
            <option value="doctor">Doctor</option>
            <option value="pharmacist">Pharmacist</option>
          </select>
        </div>
      </div>

      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
        {MOCK_AUDIT_LOGS.map((log, i) => (
          <div key={log.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className={cn(
              "flex items-center justify-center w-10 h-10 rounded-full border-4 border-navy-900 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow",
              log.action === 'CONSENT_REVOKED' ? "bg-coral-500" : 
              log.action === 'CONSENT_CAPTURED' ? "bg-green-500" : "bg-teal-500"
            )}>
              {log.action.includes('CONSENT') ? <ShieldAlert className="w-4 h-4 text-navy-900" /> : <ShieldCheck className="w-4 h-4 text-navy-900" />}
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className={cn(
                  "text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider",
                  log.action === 'CONSENT_REVOKED' ? "bg-coral-500/20 text-coral-400" : 
                  "bg-white/10 text-white/70"
                )}>
                  {log.action}
                </span>
                <time className="text-xs text-white/50">{format(new Date(log.timestamp), 'h:mm a')}</time>
              </div>
              <p className="text-sm font-medium mb-1">{log.user}</p>
              <p className="text-xs text-white/60">Patient: {log.patientId} • {log.purpose}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab() {
  return (
    <div className="glass-panel p-6 rounded-3xl max-w-2xl">
      <h3 className="font-heading font-bold text-xl mb-6 flex items-center gap-2">
        <Settings className="w-5 h-5 text-teal-400" />
        Clinic Settings
      </h3>
      
      <form className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-white/70 mb-2">Clinic Name</label>
            <input 
              type="text" 
              defaultValue="HealthHub Central"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400"
            />
          </div>
          <div>
            <label className="block text-sm text-white/70 mb-2">Address</label>
            <textarea 
              defaultValue="123 Medical Plaza, Cityville, ST 12345"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400 min-h-[100px]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-white/70 mb-2">Opening Time</label>
              <input 
                type="time" 
                defaultValue="08:00"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400"
              />
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-2">Closing Time</label>
              <input 
                type="time" 
                defaultValue="20:00"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-white/70 mb-2">Default Consultation Fee ($)</label>
            <input 
              type="number" 
              defaultValue="150"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400"
            />
          </div>
        </div>

        <button type="button" className="py-3 px-6 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold transition-colors">
          Save Changes
        </button>
      </form>
    </div>
  );
}

// Simple count up animation component
function CountUp({ end, duration = 2000 }: { end: number, duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Ease out quad
      const easeOut = percentage * (2 - percentage);
      
      setCount(Math.floor(easeOut * end));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
}
