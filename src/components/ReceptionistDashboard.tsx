import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_USER, MOCK_APPOINTMENTS } from '../lib/mockData';
import { Calendar, Users, Receipt, QrCode, Search, CheckCircle2, MonitorPlay, FileText, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

const TABS = ['Appointments Manager', 'Queue Display', 'Billing'];

export default function ReceptionistDashboard() {
  const [activeTab, setActiveTab] = useState('Appointments Manager');
  const user = MOCK_USER.receptionist;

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
                  layoutId="activeTabRec"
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
        {activeTab === 'Appointments Manager' && <AppointmentsManager />}
        {activeTab === 'Queue Display' && <QueueDisplay />}
        {activeTab === 'Billing' && <BillingTab />}
      </motion.div>
    </div>
  );
}

function AppointmentsManager() {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [selectedAppt, setSelectedAppt] = useState<any>(null);

  const handleCheckIn = (appt: any) => {
    setSelectedAppt(appt);
    setShowCheckIn(true);
  };

  return (
    <div className="glass-panel p-6 rounded-3xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h3 className="font-heading font-bold text-xl">Appointments Manager</h3>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <input 
              type="text" 
              placeholder="Search patient or ID..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-teal-400"
            />
            <Search className="w-4 h-4 text-white/50 absolute left-3 top-2.5" />
          </div>
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-colors">
            Filter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-white/50 text-sm">
              <th className="pb-3 font-medium">Time</th>
              <th className="pb-3 font-medium">Patient</th>
              <th className="pb-3 font-medium">Doctor</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {MOCK_APPOINTMENTS.map(appt => (
              <tr key={appt.id} className="hover:bg-white/5 transition-colors">
                <td className="py-4 text-sm">{format(new Date(appt.date), 'h:mm a')}</td>
                <td className="py-4">
                  <p className="font-medium">{appt.patientName}</p>
                  <p className="text-xs text-white/50">{appt.patientId}</p>
                </td>
                <td className="py-4 text-sm">{appt.doctorName}</td>
                <td className="py-4">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    appt.status === 'Confirmed' ? "bg-teal-400/20 text-teal-400" :
                    appt.status === 'Pending' ? "bg-amber-400/20 text-amber-400" :
                    appt.status === 'Completed' ? "bg-green-400/20 text-green-400" :
                    "bg-coral-400/20 text-coral-400"
                  )}>
                    {appt.status}
                  </span>
                </td>
                <td className="py-4 text-right">
                  {appt.status === 'Confirmed' && (
                    <button 
                      onClick={() => handleCheckIn(appt)}
                      className="px-4 py-1.5 bg-teal-500 hover:bg-teal-400 text-navy-900 text-sm font-bold rounded-lg transition-colors"
                    >
                      Check In
                    </button>
                  )}
                  {appt.status === 'Pending' && (
                    <button className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition-colors">
                      Confirm
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Data Boundary Visual */}
      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-center gap-2 text-xs text-white/40">
        <ShieldAlert className="w-4 h-4" />
        Clinical notes and diagnosis columns are restricted from this view.
      </div>

      {/* Check-in Modal */}
      <AnimatePresence>
        {showCheckIn && selectedAppt && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="glass-panel w-full max-w-md p-6 rounded-3xl relative"
            >
              <button 
                onClick={() => setShowCheckIn(false)}
                className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white/50" />
              </button>
              
              <h3 className="font-heading font-bold text-xl mb-6">Patient Check-In</h3>
              
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-6">
                <p className="text-sm text-white/50 mb-1">Patient</p>
                <p className="font-medium text-lg">{selectedAppt.patientName}</p>
                <p className="text-sm text-white/70">{selectedAppt.patientId}</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center bg-black/20">
                  <QrCode className="w-12 h-12 text-white/30 mx-auto mb-2" />
                  <p className="text-sm text-white/50">Scan Patient QR Code</p>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="h-px bg-white/10 flex-1"></div>
                  <span className="text-xs text-white/50 uppercase">OR</span>
                  <div className="h-px bg-white/10 flex-1"></div>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Manual ID Entry</label>
                  <input 
                    type="text" 
                    defaultValue={selectedAppt.patientId}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>

              <button 
                onClick={() => setShowCheckIn(false)}
                className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                Confirm & Generate Token
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function QueueDisplay() {
  const [highContrast, setHighContrast] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
      <div className={cn(
        "lg:col-span-2 rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden transition-colors duration-500",
        highContrast ? "bg-white text-black" : "glass-panel"
      )}>
        <button 
          onClick={() => setHighContrast(!highContrast)}
          className="absolute top-4 right-4 p-2 rounded-lg bg-black/10 hover:bg-black/20 transition-colors flex items-center gap-2 text-sm font-medium"
        >
          <MonitorPlay className="w-4 h-4" />
          Toggle Display Mode
        </button>

        <h2 className={cn("text-2xl font-medium mb-4 tracking-widest uppercase", highContrast ? "text-black/50" : "text-white/50")}>
          Now Serving
        </h2>
        <div className={cn(
          "text-[12rem] font-heading font-bold leading-none mb-8 drop-shadow-2xl",
          highContrast ? "text-black" : "text-teal-400"
        )}>
          21
        </div>
        
        <div className={cn(
          "text-3xl font-medium px-8 py-4 rounded-2xl",
          highContrast ? "bg-black/5" : "bg-white/5 border border-white/10"
        )}>
          Room 102 • Dr. Marcus Chen
        </div>
      </div>

      <div className="glass-panel p-6 rounded-3xl flex flex-col">
        <h3 className="font-heading font-bold text-xl mb-6">Operator Controls</h3>
        
        <button className="w-full py-4 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold text-lg transition-colors mb-8 shadow-[0_0_20px_rgba(0,212,170,0.3)]">
          Call Next Token
        </button>

        <h4 className="font-medium text-white/70 mb-4">Upcoming Queue</h4>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {[22, 23, 24, 25].map((token, i) => (
            <div key={token} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-teal-400">{token}</span>
                <div>
                  <p className="font-medium">Patient {token}</p>
                  <p className="text-xs text-white/50">Cardiology</p>
                </div>
              </div>
              <span className="text-xs text-amber-400 bg-amber-400/10 px-2 py-1 rounded">Waiting</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BillingTab() {
  const [showReceipt, setShowReceipt] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  const handleReceipt = (appt: any) => {
    setSelectedInvoice(appt);
    setShowReceipt(true);
  };

  return (
    <div className="glass-panel p-6 rounded-3xl">
      <h3 className="font-heading font-bold text-xl mb-6">Billing & Invoices</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-white/50 text-sm">
              <th className="pb-3 font-medium">Invoice ID</th>
              <th className="pb-3 font-medium">Patient</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {MOCK_APPOINTMENTS.map((appt, i) => (
              <tr key={appt.id} className="hover:bg-white/5 transition-colors">
                <td className="py-4 text-sm font-mono text-teal-400">INV-{2000 + i}</td>
                <td className="py-4">
                  <p className="font-medium">{appt.patientName}</p>
                  <p className="text-xs text-white/50">{format(new Date(appt.date), 'MMM dd, yyyy')}</p>
                </td>
                <td className="py-4 font-medium">${appt.fee}.00</td>
                <td className="py-4">
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    appt.status === 'Completed' ? "bg-green-400/20 text-green-400" :
                    "bg-amber-400/20 text-amber-400"
                  )}>
                    {appt.status === 'Completed' ? 'Paid' : 'Pending'}
                  </span>
                </td>
                <td className="py-4 text-right">
                  <button 
                    onClick={() => handleReceipt(appt)}
                    className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors inline-flex items-center justify-center"
                    title="Generate Receipt"
                  >
                    <FileText className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Receipt Modal */}
      <AnimatePresence>
        {showReceipt && selectedInvoice && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white text-navy-900 w-full max-w-md p-8 rounded-xl relative shadow-2xl"
            >
              <button 
                onClick={() => setShowReceipt(false)}
                className="absolute top-4 right-4 p-2 hover:bg-black/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-navy-900/50" />
              </button>
              
              <div className="text-center mb-8 border-b-2 border-dashed border-navy-900/20 pb-6">
                <h2 className="text-2xl font-heading font-bold text-navy-900 mb-1">HealthHub Central</h2>
                <p className="text-sm text-navy-900/60">123 Medical Plaza, Cityville</p>
                <p className="text-sm text-navy-900/60">Tel: +1 234 567 8900</p>
              </div>

              <div className="space-y-2 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-navy-900/60">Receipt No:</span>
                  <span className="font-medium">RCPT-84920</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-900/60">Date:</span>
                  <span className="font-medium">{format(new Date(), 'MMM dd, yyyy h:mm a')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-900/60">Patient:</span>
                  <span className="font-medium">{selectedInvoice.patientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-navy-900/60">Doctor:</span>
                  <span className="font-medium">{selectedInvoice.doctorName}</span>
                </div>
              </div>

              <div className="border-t border-b border-navy-900/20 py-4 mb-6">
                <div className="flex justify-between mb-2 font-bold text-sm">
                  <span>Description</span>
                  <span>Amount</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Consultation Fee</span>
                  <span>${selectedInvoice.fee}.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Tax (0%)</span>
                  <span>$0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-8">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl">${selectedInvoice.fee}.00</span>
              </div>

              <button className="w-full py-3 rounded-xl bg-navy-900 text-white font-bold transition-colors flex items-center justify-center gap-2">
                <Receipt className="w-5 h-5" />
                Print Receipt
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
