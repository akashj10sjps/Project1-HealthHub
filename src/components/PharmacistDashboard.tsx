import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_USER, MOCK_PRESCRIPTIONS } from '../lib/mockData';
import { Pill, Check, AlertCircle, Bell, X, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export default function PharmacistDashboard() {
  const [selectedRx, setSelectedRx] = useState<any>(null);
  const user = MOCK_USER.pharmacist;

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h2 className="text-2xl font-heading font-bold">Prescription Inbox</h2>
          <p className="text-white/60">Pending fulfillments for {user.clinic}</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 rounded-full bg-teal-400/20 text-teal-400 text-sm font-medium">
            {MOCK_PRESCRIPTIONS.filter(r => r.status === 'Pending').length} Pending
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inbox List */}
        <div className="lg:col-span-2 space-y-4">
          {MOCK_PRESCRIPTIONS.map(rx => (
            <div 
              key={rx.id} 
              onClick={() => setSelectedRx(rx)}
              className={cn(
                "glass-panel p-6 rounded-3xl cursor-pointer transition-all duration-300 border-2 clickable-card",
                selectedRx?.id === rx.id ? "border-teal-400 bg-white/10" : "border-transparent hover:bg-white/10"
              )}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                    <Pill className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{rx.patientName}</h3>
                    <p className="text-sm text-white/50">{rx.patientId} • {rx.doctorName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium inline-block mb-2",
                    rx.status === 'Pending' ? "bg-amber-400/20 text-amber-400" :
                    rx.status === 'Dispensed' ? "bg-green-400/20 text-green-400" :
                    "bg-teal-400/20 text-teal-400"
                  )}>
                    {rx.status}
                  </span>
                  <p className="text-xs text-white/50">{format(new Date(rx.date), 'MMM dd, h:mm a')}</p>
                </div>
              </div>

              <div className="bg-navy-900/50 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldAlert className="w-4 h-4 text-white/30" />
                  <span className="text-xs text-white/40 uppercase tracking-wider font-medium">Clinical notes hidden</span>
                </div>
                <div className="space-y-2">
                  {rx.medications.map((med: any, idx: number) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="font-medium text-white/90">{med.name}</span>
                      <span className="text-white/60">{med.dosage} • {med.frequency}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedRx ? (
              <motion.div
                key="action-panel"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="glass-panel p-6 rounded-3xl sticky top-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-heading font-bold text-xl">Dispense Action</h3>
                  <button onClick={() => setSelectedRx(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                    <X className="w-5 h-5 text-white/50" />
                  </button>
                </div>

                <div className="mb-6 pb-6 border-b border-white/10">
                  <p className="text-sm text-white/50 mb-1">Prescription ID</p>
                  <p className="font-mono text-teal-400 mb-4">{selectedRx.id}</p>
                  
                  <p className="text-sm text-white/50 mb-1">Patient</p>
                  <p className="font-medium mb-4">{selectedRx.patientName} ({selectedRx.patientId})</p>
                  
                  <p className="text-sm text-white/50 mb-1">Prescribed By</p>
                  <p className="font-medium">{selectedRx.doctorName}</p>
                </div>

                <div className="space-y-4 mb-8">
                  <h4 className="font-medium text-sm text-white/70">Medications to Dispense</h4>
                  {selectedRx.medications.map((med: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10">
                      <p className="font-bold">{med.name}</p>
                      <p className="text-sm text-white/60">{med.dosage} • {med.duration}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <button className="w-full py-3 rounded-xl bg-green-500 hover:bg-green-400 text-navy-900 font-bold transition-colors flex items-center justify-center gap-2">
                    <Check className="w-5 h-5" />
                    Mark Dispensed
                  </button>
                  <button className="w-full py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 font-bold transition-colors flex items-center justify-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Mark Partial
                  </button>
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10">
                    <button className="py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors flex items-center justify-center gap-2">
                      <Bell className="w-4 h-4" />
                      Notify Patient
                    </button>
                    <button className="py-2 rounded-xl bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors flex items-center justify-center gap-2">
                      <Bell className="w-4 h-4" />
                      Notify Doctor
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-12 rounded-3xl flex flex-col items-center justify-center text-center h-full min-h-[400px]"
              >
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                  <Pill className="w-10 h-10 text-white/30" />
                </div>
                <p className="text-white/50">Select a prescription from the inbox to view details and dispense.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
