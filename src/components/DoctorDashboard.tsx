import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_USER, MOCK_APPOINTMENTS, MOCK_PRESCRIPTIONS } from '../lib/mockData';
import { Users, Video, FileSignature, ClipboardList, Check, X, Lock, Send, Paperclip } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

const TABS = ['Today\'s Queue', 'Teleconsult Room', 'E-Prescription', 'Patient Record'];

export default function DoctorDashboard() {
  const [activeTab, setActiveTab] = useState('Today\'s Queue');
  const [activePatient, setActivePatient] = useState<any>(null);
  const user = MOCK_USER.doctor;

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
                  layoutId="activeTabDoc"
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
        {activeTab === 'Today\'s Queue' && <QueueTab setActivePatient={setActivePatient} setActiveTab={setActiveTab} />}
        {activeTab === 'Teleconsult Room' && <TeleconsultTab activePatient={activePatient} />}
        {activeTab === 'E-Prescription' && <PrescriptionTab activePatient={activePatient} />}
        {activeTab === 'Patient Record' && <RecordTab activePatient={activePatient} />}
      </motion.div>
    </div>
  );
}

function QueueTab({ setActivePatient, setActiveTab }: { setActivePatient: any, setActiveTab: any }) {
  const todayAppts = MOCK_APPOINTMENTS.filter(a => a.doctorName === MOCK_USER.doctor.name);
  
  const stats = {
    total: todayAppts.length,
    seen: todayAppts.filter(a => a.status === 'Completed').length,
    waiting: todayAppts.filter(a => a.status === 'Pending' || a.status === 'Confirmed').length,
    noShow: todayAppts.filter(a => a.status === 'No-Show').length,
  };

  const handleCallNext = (appt: any) => {
    setActivePatient(appt);
    setActiveTab('Patient Record');
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.total, color: 'text-white' },
          { label: 'Seen', value: stats.seen, color: 'text-green-400' },
          { label: 'Waiting', value: stats.waiting, color: 'text-amber-400' },
          { label: 'No-Show', value: stats.noShow, color: 'text-coral-400' },
        ].map(stat => (
          <div key={stat.label} className="glass-panel p-4 rounded-2xl text-center">
            <p className="text-white/50 text-sm mb-1">{stat.label}</p>
            <p className={cn("text-3xl font-heading font-bold", stat.color)}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Queue List */}
      <div className="glass-panel p-6 rounded-3xl">
        <h3 className="font-heading font-bold text-xl mb-6">Live Queue</h3>
        <div className="space-y-3">
          {todayAppts.map(appt => (
            <div key={appt.id} className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors gap-4">
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="w-12 h-12 rounded-full bg-navy-900 border border-white/20 flex items-center justify-center font-heading font-bold text-lg text-teal-400">
                  {appt.token}
                </div>
                <div>
                  <p className="font-bold">{appt.patientName}</p>
                  <p className="text-sm text-white/60">{format(new Date(appt.date), 'h:mm a')} • {appt.patientId}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium",
                  appt.status === 'Confirmed' ? "bg-teal-400/20 text-teal-400" :
                  appt.status === 'Pending' ? "bg-amber-400/20 text-amber-400" :
                  appt.status === 'Completed' ? "bg-green-400/20 text-green-400" :
                  "bg-coral-400/20 text-coral-400"
                )}>
                  {appt.status}
                </span>
                
                <div className="flex gap-2">
                  {appt.status !== 'Completed' && appt.status !== 'No-Show' && (
                    <>
                      <button 
                        onClick={() => handleCallNext(appt)}
                        className="px-4 py-2 rounded-lg bg-teal-500/20 text-teal-400 hover:bg-teal-500/30 transition-colors text-sm font-medium"
                      >
                        Call Next
                      </button>
                      <button className="p-2 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 transition-colors" title="Complete">
                        <Check className="w-5 h-5" />
                      </button>
                      <button className="p-2 rounded-lg bg-coral-500/10 hover:bg-coral-500/20 text-coral-400 transition-colors" title="No-Show">
                        <X className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeleconsultTab({ activePatient }: { activePatient: any }) {
  if (!activePatient) {
    return <LockedState message="Select a patient from the queue to start teleconsultation." />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
      <div className="glass-panel p-4 rounded-3xl lg:col-span-3 flex flex-col gap-4">
        {/* Video Grid */}
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="bg-black/40 rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center">
            <p className="text-white/50">Doctor Camera</p>
            <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 rounded-lg text-sm backdrop-blur-md">You</div>
          </div>
          <div className="bg-black/40 rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center">
            <p className="text-white/50">Patient Camera</p>
            <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 rounded-lg text-sm backdrop-blur-md">{activePatient.patientName}</div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="h-16 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center gap-4">
          <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <Video className="w-5 h-5" />
          </button>
          <button className="px-6 py-2 rounded-full bg-coral-500 hover:bg-coral-400 text-navy-900 font-bold transition-colors">
            End Call
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="glass-panel p-4 rounded-3xl flex flex-col">
        <div className="mb-4 pb-4 border-b border-white/10">
          <h4 className="font-bold">{activePatient.patientName}</h4>
          <p className="text-sm text-white/50">{activePatient.patientId}</p>
        </div>
        
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          <div className="bg-white/5 p-3 rounded-xl rounded-tl-none text-sm w-[85%]">
            Hello Doctor, I've uploaded my recent blood test results.
          </div>
          <div className="bg-teal-400/20 text-teal-50 p-3 rounded-xl rounded-tr-none text-sm w-[85%] ml-auto">
            I see them. Let's discuss the cholesterol levels.
          </div>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Type a message..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:border-teal-400"
          />
          <Paperclip className="w-4 h-4 text-white/50 absolute left-3 top-3.5" />
          <button className="absolute right-2 top-2 p-1.5 bg-teal-500 rounded-lg text-navy-900">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function PrescriptionTab({ activePatient }: { activePatient: any }) {
  const [medications, setMedications] = useState([{ name: '', dosage: '', frequency: '', duration: '' }]);
  const [diagnosis, setDiagnosis] = useState('');

  if (!activePatient) {
    return <LockedState message="Select a patient from the queue to write a prescription." />;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Form */}
      <div className="glass-panel p-6 rounded-3xl overflow-y-auto max-h-[calc(100vh-200px)]">
        <h3 className="font-heading font-bold text-xl mb-6">E-Prescription</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm text-white/70 mb-2">Diagnosis</label>
            <input 
              type="text" 
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-teal-400"
              placeholder="e.g. Hypertension"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm text-white/70">Medications</label>
              <button 
                onClick={() => setMedications([...medications, { name: '', dosage: '', frequency: '', duration: '' }])}
                className="text-xs text-teal-400 hover:underline"
              >
                + Add Medication
              </button>
            </div>
            
            <div className="space-y-4">
              {medications.map((med, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4">
                  <input 
                    type="text" 
                    placeholder="Medication Name"
                    value={med.name}
                    onChange={(e) => {
                      const newMeds = [...medications];
                      newMeds[idx].name = e.target.value;
                      setMedications(newMeds);
                    }}
                    className="w-full bg-navy-900/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-400"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input 
                      type="text" 
                      placeholder="Dosage"
                      value={med.dosage}
                      onChange={(e) => {
                        const newMeds = [...medications];
                        newMeds[idx].dosage = e.target.value;
                        setMedications(newMeds);
                      }}
                      className="w-full bg-navy-900/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-400"
                    />
                    <input 
                      type="text" 
                      placeholder="Frequency"
                      value={med.frequency}
                      onChange={(e) => {
                        const newMeds = [...medications];
                        newMeds[idx].frequency = e.target.value;
                        setMedications(newMeds);
                      }}
                      className="w-full bg-navy-900/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-400"
                    />
                    <input 
                      type="text" 
                      placeholder="Duration"
                      value={med.duration}
                      onChange={(e) => {
                        const newMeds = [...medications];
                        newMeds[idx].duration = e.target.value;
                        setMedications(newMeds);
                      }}
                      className="w-full bg-navy-900/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-teal-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full py-3 rounded-xl bg-teal-500 text-navy-900 font-bold hover:bg-teal-400 transition-colors">
            Submit Prescription
          </button>
        </div>
      </div>

      {/* Live Preview */}
      <div className="glass-panel p-6 rounded-3xl bg-white/5">
        <h3 className="text-white/50 text-sm font-medium mb-4 uppercase tracking-wider">Live Preview</h3>
        
        <div className="bg-white text-navy-900 p-8 rounded-xl shadow-xl">
          <div className="border-b-2 border-navy-900/10 pb-4 mb-6 flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-heading font-bold text-navy-900">HealthHub</h2>
              <p className="text-sm text-navy-900/60">Dr. Marcus Chen • Cardiology</p>
            </div>
            <div className="text-right text-sm text-navy-900/60">
              <p>Date: {format(new Date(), 'MMM dd, yyyy')}</p>
              <p>Patient: {activePatient.patientName}</p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-bold text-navy-900/60 uppercase">Diagnosis</p>
            <p className="text-lg">{diagnosis || '---'}</p>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-bold text-navy-900/60 uppercase border-b border-navy-900/10 pb-2">Rx</p>
            {medications.map((med, idx) => (
              <div key={idx} className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-lg">{med.name || '---'}</p>
                  <p className="text-navy-900/70">{med.dosage || '-'} • {med.frequency || '-'}</p>
                </div>
                <p className="font-medium">{med.duration || '-'}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-4 border-t border-navy-900/10 text-right">
            <p className="font-handwriting text-2xl text-navy-900/50 mb-1">Dr. Marcus Chen</p>
            <p className="text-sm text-navy-900/60">Signature</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecordTab({ activePatient }: { activePatient: any }) {
  if (!activePatient) {
    return <LockedState message="Select a patient to view their medical record." />;
  }

  return (
    <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
      <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-teal-400/20 text-teal-400 text-xs font-medium border border-teal-400/30 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
        Access Logged
      </div>

      <div className="flex items-center gap-6 mb-8 border-b border-white/10 pb-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400/20 to-violet-500/20 flex items-center justify-center text-2xl font-bold">
          {activePatient.patientName.split(' ').map((n: string) => n[0]).join('')}
        </div>
        <div>
          <h2 className="text-2xl font-heading font-bold">{activePatient.patientName}</h2>
          <p className="text-white/60">{activePatient.patientId}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-teal-400" />
            Visit History
          </h4>
          <div className="space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-sm text-white/50 mb-1">March 15, 2026</p>
                <p className="font-medium mb-2">Routine Checkup</p>
                <p className="text-sm text-white/70">Patient reported mild chest pain. ECG normal. Prescribed rest and observation.</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
            <FileSignature className="w-5 h-5 text-violet-400" />
            Active Prescriptions
          </h4>
          <div className="space-y-4">
            {MOCK_PRESCRIPTIONS.map(rx => (
              <div key={rx.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex justify-between mb-2">
                  <p className="text-sm text-white/50">{format(new Date(rx.date), 'MMM dd, yyyy')}</p>
                  <span className="text-xs text-teal-400">{rx.status}</span>
                </div>
                {rx.medications.map((med, idx) => (
                  <p key={idx} className="font-medium">{med.name} - {med.dosage}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LockedState({ message }: { message: string }) {
  return (
    <div className="glass-panel p-12 rounded-3xl flex flex-col items-center justify-center text-center h-[60vh]">
      <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
        <Lock className="w-10 h-10 text-white/30" />
      </div>
      <h3 className="text-2xl font-heading font-bold mb-2">Access Restricted</h3>
      <p className="text-white/50 max-w-md">{message}</p>
    </div>
  );
}
