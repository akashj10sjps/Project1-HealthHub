import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_USER, MOCK_APPOINTMENTS, MOCK_PRESCRIPTIONS } from '../lib/mockData';
import { Calendar, Clock, Video, FileText, Activity, MapPin, Phone, X, ShieldAlert, Loader2, Navigation, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';

const TABS = ['Home', 'Appointments', 'Live Queue', 'Teleconsult', 'Records'];

export default function PatientDashboard() {
  const [activeTab, setActiveTab] = useState('Home');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const user = MOCK_USER.patient;

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* Tab Navigation */}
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
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-400 rounded-full shadow-[0_0_10px_rgba(0,212,170,0.5)]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1"
      >
        {activeTab === 'Home' && <HomeTab user={user} onBookNew={() => setShowBookingModal(true)} />}
        {activeTab === 'Appointments' && <AppointmentsTab onBookNew={() => setShowBookingModal(true)} />}
        {activeTab === 'Live Queue' && <LiveQueueTab />}
        {activeTab === 'Teleconsult' && <TeleconsultTab />}
        {activeTab === 'Records' && <RecordsTab />}
      </motion.div>

      <BookingModal isOpen={showBookingModal} onClose={() => setShowBookingModal(false)} />
    </div>
  );
}

function HomeTab({ user, onBookNew }: { user: any, onBookNew: () => void }) {
  const nextAppt = MOCK_APPOINTMENTS.find(a => a.patientId === user.id && new Date(a.date) > new Date());
  const [showNearbyModal, setShowNearbyModal] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');

  const handleGetLocation = () => {
    setLocationLoading(true);
    setLocationError('');
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      setLocationLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCurrentLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationLoading(false);
      },
      (error) => {
        setLocationError('Failed to get location. Please enable permissions.');
        setLocationLoading(false);
      }
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Patient Card */}
      <div className="glass-panel p-6 rounded-3xl lg:col-span-2 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[80px]"></div>
        
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center relative z-10">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-teal-400/20 to-violet-500/20 border border-white/10 flex items-center justify-center text-3xl font-bold text-white">
            {user.name.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-2xl font-heading font-bold">{user.name}</h3>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-teal-400">
                {user.id}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              <div>
                <p className="text-white/50 text-xs mb-1">DOB</p>
                <p className="font-medium">{user.dob}</p>
              </div>
              <div>
                <p className="text-white/50 text-xs mb-1">Blood Group</p>
                <p className="font-medium text-coral-400">{user.bloodGroup}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-white/50 text-xs mb-1">Primary Clinic</p>
                <p className="font-medium flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-teal-400" />
                  {user.clinic}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-panel p-6 rounded-3xl flex flex-col gap-4">
        <h4 className="font-heading font-semibold text-lg mb-2">Quick Actions</h4>
        <button 
          onClick={onBookNew}
          className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-4 transition-all group"
        >
          <div className="w-10 h-10 rounded-lg bg-teal-400/20 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="text-left">
            <p className="font-medium">Book Appointment</p>
            <p className="text-xs text-white/50">Schedule a clinic visit</p>
          </div>
        </button>
        <button className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-4 transition-all group">
          <div className="w-10 h-10 rounded-lg bg-violet-400/20 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
            <Video className="w-5 h-5" />
          </div>
          <div className="text-left">
            <p className="font-medium">Teleconsult</p>
            <p className="text-xs text-white/50">Join virtual waiting room</p>
          </div>
        </button>
        <button 
          onClick={() => setShowNearbyModal(true)}
          className="w-full p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center gap-4 transition-all group"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-400/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
            <Navigation className="w-5 h-5" />
          </div>
          <div className="text-left">
            <p className="font-medium">Find Nearby Clinics</p>
            <p className="text-xs text-white/50">Locate clinics near you</p>
          </div>
        </button>

        {/* Location Display */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 transition-all">
          <button 
            onClick={handleGetLocation}
            disabled={locationLoading}
            className="w-full flex items-center gap-4 group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-400/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
              {locationLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <MapPin className="w-5 h-5" />}
            </div>
            <div className="text-left flex-1">
              <p className="font-medium">My Coordinates</p>
              <p className="text-xs text-white/50">Get current GPS location</p>
            </div>
          </button>
          
          {currentLocation && (
            <div className="mt-4 pt-4 border-t border-white/10 text-sm">
              <div className="flex justify-between items-center mb-1">
                <span className="text-white/50">Latitude:</span>
                <span className="text-teal-400 font-mono">{currentLocation.lat.toFixed(6)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/50">Longitude:</span>
                <span className="text-teal-400 font-mono">{currentLocation.lng.toFixed(6)}</span>
              </div>
            </div>
          )}
          {locationError && (
            <div className="mt-4 pt-4 border-t border-white/10 text-sm text-coral-400 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{locationError}</span>
            </div>
          )}
        </div>
      </div>

      {/* Upcoming Appointment */}
      {nextAppt && (
        <div className="glass-panel p-6 rounded-3xl lg:col-span-3">
          <h4 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-teal-400" />
            Upcoming Appointment
          </h4>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-6">
              <div className="text-center px-6 border-r border-white/10">
                <p className="text-sm text-teal-400 font-medium uppercase">{format(new Date(nextAppt.date), 'MMM')}</p>
                <p className="text-3xl font-heading font-bold">{format(new Date(nextAppt.date), 'dd')}</p>
                <p className="text-sm text-white/70">{format(new Date(nextAppt.date), 'h:mm a')}</p>
              </div>
              <div>
                <h5 className="text-xl font-bold mb-1">{nextAppt.doctorName}</h5>
                <p className="text-white/70">{nextAppt.specialty}</p>
                <div className="flex gap-2 mt-3">
                  <span className="px-3 py-1 rounded-full bg-teal-400/20 text-teal-400 text-xs font-medium">
                    {nextAppt.status}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-white/70 text-xs font-medium">
                    Token: {nextAppt.token}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors font-medium">
                Reschedule
              </button>
              <button className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-navy-900 transition-colors font-bold">
                Check Queue
              </button>
            </div>
          </div>
        </div>
      )}

      <NearbyClinicsModal isOpen={showNearbyModal} onClose={() => setShowNearbyModal(false)} />
    </div>
  );
}

function NearbyClinicsModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [places, setPlaces] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      fetchNearby();
    } else {
      setResult('');
      setPlaces([]);
      setError('');
    }
  }, [isOpen]);

  const fetchNearby = async () => {
    setLoading(true);
    setError('');
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Find 3 good medical clinics or hospitals nearby. Provide a brief summary of each.",
          config: {
            tools: [{googleMaps: {}}],
            toolConfig: {
              retrievalConfig: {
                latLng: {
                  latitude: position.coords.latitude,
                  longitude: position.coords.longitude
                }
              }
            }
          }
        });
        
        setResult(response.text || '');
        const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks) {
          const mapLinks = chunks.filter(c => c.maps?.uri).map(c => c.maps);
          setPlaces(mapLinks);
        }
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch data from AI.');
        setLoading(false);
      }
    }, (err) => {
      console.error(err);
      setError('Failed to get location. Please enable location permissions.');
      setLoading(false);
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="glass-panel w-full max-w-2xl max-h-[80vh] flex flex-col rounded-3xl relative overflow-hidden"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center shrink-0">
              <h3 className="font-heading font-bold text-xl flex items-center gap-2">
                <Navigation className="w-5 h-5 text-teal-400" />
                Nearby Clinics & Hospitals
              </h3>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white/50" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-12 text-white/50">
                  <Loader2 className="w-8 h-8 animate-spin text-teal-400 mb-4" />
                  <p>Locating nearby facilities...</p>
                </div>
              ) : error ? (
                <div className="p-4 rounded-xl bg-coral-500/20 border border-coral-500/30 text-coral-400 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>{error}</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="prose prose-invert prose-teal max-w-none">
                    <Markdown>{result}</Markdown>
                  </div>
                  
                  {places.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-white/10">
                      <h4 className="font-bold mb-4 text-white/70">Map Links</h4>
                      <div className="grid gap-3">
                        {places.map((place, i) => (
                          <a 
                            key={i}
                            href={place.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                          >
                            <MapPin className="w-5 h-5 text-teal-400" />
                            <span className="font-medium">{place.title || 'View on Google Maps'}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


function AppointmentsTab({ onBookNew }: { onBookNew: () => void }) {
  const [selectedApptId, setSelectedApptId] = useState<string | null>(null);
  const [appointments, setAppointments] = useState(MOCK_APPOINTMENTS.filter(a => a.patientId === MOCK_USER.patient.id));
  const [actionModal, setActionModal] = useState<{ type: 'reschedule' | 'cancel', apptId: string } | null>(null);

  const handleAction = (type: 'reschedule' | 'cancel', apptId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActionModal({ type, apptId });
  };

  const confirmAction = () => {
    if (!actionModal) return;
    
    if (actionModal.type === 'cancel') {
      setAppointments(prev => prev.map(a => a.id === actionModal.apptId ? { ...a, status: 'Cancelled' } : a));
    } else if (actionModal.type === 'reschedule') {
      // For demo, just change date to tomorrow
      setAppointments(prev => prev.map(a => {
        if (a.id === actionModal.apptId) {
          const newDate = new Date(a.date);
          newDate.setDate(newDate.getDate() + 1);
          return { ...a, date: newDate.toISOString(), status: 'Pending' };
        }
        return a;
      }));
    }
    setActionModal(null);
  };

  return (
    <div className="glass-panel p-6 rounded-3xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-heading font-bold text-xl">My Appointments</h3>
        <button 
          onClick={onBookNew}
          className="px-4 py-2 bg-teal-500 text-navy-900 font-bold rounded-xl hover:bg-teal-400 transition-colors"
        >
          Book New
        </button>
      </div>
      <div className="space-y-4">
        {appointments.map(appt => (
          <div 
            key={appt.id} 
            onClick={() => setSelectedApptId(selectedApptId === appt.id ? null : appt.id)}
            className={cn(
              "flex flex-col p-4 rounded-2xl border transition-all cursor-pointer clickable-card",
              selectedApptId === appt.id ? "bg-white/10 border-teal-400/50" : "bg-white/5 border-white/10 hover:bg-white/10"
            )}
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400/20 to-violet-500/20 flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <p className="font-bold">{appt.doctorName}</p>
                  <p className="text-sm text-white/60">{format(new Date(appt.date), 'MMM dd, yyyy - h:mm a')}</p>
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
                <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                  <button 
                    onClick={(e) => handleAction('reschedule', appt.id, e)}
                    disabled={appt.status === 'Completed' || appt.status === 'Cancelled'}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Reschedule
                  </button>
                  <button 
                    onClick={(e) => handleAction('cancel', appt.id, e)}
                    disabled={appt.status === 'Completed' || appt.status === 'Cancelled'}
                    className="p-2 rounded-lg bg-coral-500/10 hover:bg-coral-500/20 text-coral-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {selectedApptId === appt.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-white/50 mb-1 uppercase tracking-wider font-medium">Appt ID</p>
                      <p className="font-mono text-sm text-teal-400">{appt.id}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-1 uppercase tracking-wider font-medium">Specialty</p>
                      <p className="text-sm font-medium">{appt.specialty}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-1 uppercase tracking-wider font-medium">Queue Token</p>
                      <p className="text-sm font-medium">{appt.token || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-1 uppercase tracking-wider font-medium">Est. Fee</p>
                      <p className="text-sm font-medium">${appt.fee}</p>
                    </div>
                    <div className="col-span-2 md:col-span-4 bg-navy-900/50 p-3 rounded-xl border border-white/5 mt-2">
                      <p className="text-xs text-white/50 mb-1 uppercase tracking-wider font-medium">Clinic Location</p>
                      <p className="text-sm flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-teal-400" />
                        HealthHub Central, 123 Medical Drive, Suite 400
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {actionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setActionModal(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-navy-900 border border-white/10 p-6 rounded-3xl max-w-sm w-full shadow-2xl"
            >
              <h3 className="text-xl font-heading font-bold mb-2">
                {actionModal.type === 'cancel' ? 'Cancel Appointment' : 'Reschedule Appointment'}
              </h3>
              <p className="text-white/70 mb-6">
                {actionModal.type === 'cancel' 
                  ? 'Are you sure you want to cancel this appointment? This action cannot be undone.'
                  : 'Would you like to reschedule this appointment to tomorrow?'}
              </p>
              <div className="flex gap-3 justify-end">
                <button 
                  onClick={() => setActionModal(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors font-medium"
                >
                  Keep it
                </button>
                <button 
                  onClick={confirmAction}
                  className={cn(
                    "px-4 py-2 rounded-xl font-bold transition-colors",
                    actionModal.type === 'cancel' 
                      ? "bg-coral-500 hover:bg-coral-400 text-navy-900" 
                      : "bg-teal-500 hover:bg-teal-400 text-navy-900"
                  )}
                >
                  {actionModal.type === 'cancel' ? 'Yes, Cancel' : 'Yes, Reschedule'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LiveQueueTab() {
  const [currentServing, setCurrentServing] = useState(21);
  const myToken = 24;
  const eta = (myToken - currentServing) * 15; // 15 mins per patient

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentServing(prev => prev < myToken ? prev + 1 : prev);
    }, 5000); // Advance every 5s for demo
    return () => clearInterval(interval);
  }, [myToken]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="glass-panel p-8 rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-teal-500/10 to-transparent opacity-50"></div>
        <h3 className="text-white/70 font-medium mb-2 relative z-10">YOUR TOKEN</h3>
        <div className="text-8xl font-heading font-bold text-teal-400 mb-4 relative z-10 drop-shadow-[0_0_15px_rgba(0,212,170,0.5)]">
          {myToken}
        </div>
        <p className="text-lg font-medium relative z-10">Dr. Marcus Chen</p>
        <p className="text-white/50 text-sm relative z-10">Cardiology • Room 102</p>
      </div>

      <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center">
        <div className="mb-8">
          <h3 className="text-white/70 font-medium mb-2">CURRENTLY SERVING</h3>
          <div className="text-5xl font-heading font-bold mb-4">{currentServing}</div>
          
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-teal-400"
              initial={{ width: 0 }}
              animate={{ width: `${(currentServing / myToken) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-amber-400/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <p className="text-white/70 text-sm mb-1">Estimated Wait Time</p>
            <p className="text-2xl font-bold text-amber-400">~{eta} mins</p>
          </div>
        </div>

        {myToken - currentServing <= 3 && myToken - currentServing > 0 && (
          <div className="mt-6 p-4 rounded-xl bg-coral-500/20 border border-coral-500/30 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-coral-400 animate-pulse"></span>
            <p className="text-coral-400 font-medium">You're {myToken - currentServing} away. Please proceed to the waiting area.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function TeleconsultTab() {
  const [timeLeft, setTimeLeft] = useState(10); // 10 seconds for demo
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleShareLocation = () => {
    setIsLocating(true);
    setLocationError('');
    
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser');
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setIsLocating(false);
      },
      (error) => {
        setLocationError('Unable to retrieve your location');
        setIsLocating(false);
      }
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass-panel p-6 rounded-3xl lg:col-span-2 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-heading font-bold text-xl">Teleconsult Room</h3>
          <span className="px-3 py-1 rounded-full bg-white/10 text-sm font-medium">
            Dr. Marcus Chen
          </span>
        </div>
        
        <div className="flex-1 bg-black/40 rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center min-h-[400px]">
          <div className="absolute top-4 right-4 z-20">
            {location ? (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 text-xs text-white/80">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>{location.lat.toFixed(4)}, {location.lng.toFixed(4)}</span>
              </div>
            ) : (
              <button 
                onClick={handleShareLocation}
                disabled={isLocating}
                className="flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md hover:bg-black/80 rounded-lg border border-white/10 text-xs text-white/80 transition-colors"
                title="Share location with doctor"
              >
                {isLocating ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-400" />
                ) : (
                  <MapPin className="w-3.5 h-3.5 text-white/60" />
                )}
                <span>{isLocating ? 'Locating...' : 'Share Location'}</span>
              </button>
            )}
            {locationError && (
              <div className="absolute top-full right-0 mt-2 w-max px-3 py-1.5 bg-coral-500/20 border border-coral-500/30 rounded-lg text-xs text-coral-400">
                {locationError}
              </div>
            )}
          </div>

          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Video className="w-8 h-8 text-white/30" />
            </div>
            <p className="text-white/50">Camera preview</p>
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-navy-900/80 backdrop-blur-sm flex flex-col items-center justify-center">
            {timeLeft > 0 ? (
              <>
                <p className="text-white/70 mb-2">Call starts in</p>
                <div className="text-4xl font-mono font-bold text-teal-400 mb-6">
                  00:{timeLeft.toString().padStart(2, '0')}
                </div>
                <button disabled className="px-8 py-3 rounded-xl bg-white/10 text-white/50 font-bold cursor-not-allowed">
                  Join Call
                </button>
              </>
            ) : (
              <>
                <p className="text-teal-400 mb-6 font-medium">Doctor is ready</p>
                <div className="relative">
                  <div className="absolute inset-0 bg-teal-400 rounded-xl animate-ping opacity-20"></div>
                  <button className="relative px-8 py-3 rounded-xl bg-teal-500 text-navy-900 font-bold hover:bg-teal-400 transition-colors shadow-[0_0_20px_rgba(0,212,170,0.4)]">
                    Join Call Now
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-3xl flex flex-col">
        <h3 className="font-heading font-bold text-xl mb-4">Reports & Files</h3>
        
        <div className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:bg-white/5 transition-colors cursor-pointer mb-6">
          <FileText className="w-8 h-8 text-white/50 mx-auto mb-2" />
          <p className="text-sm font-medium">Drag & drop files here</p>
          <p className="text-xs text-white/50 mt-1">PDF, JPG, PNG up to 10MB</p>
        </div>

        <div className="flex-1 space-y-3">
          <p className="text-sm text-white/70 font-medium mb-2">Uploaded Files</p>
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-teal-400/20 flex items-center justify-center">
                <FileText className="w-4 h-4 text-teal-400" />
              </div>
              <div>
                <p className="text-sm font-medium">Blood_Test_Results.pdf</p>
                <p className="text-xs text-white/50">1.2 MB</p>
              </div>
            </div>
            <button className="text-white/50 hover:text-coral-400 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecordsTab() {
  const [consentGiven, setConsentGiven] = useState(true);

  return (
    <div className="glass-panel p-6 rounded-3xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="font-heading font-bold text-xl">Medical Records</h3>
        
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
          <div className="text-sm">
            <p className="font-medium">Data Sharing Consent</p>
            <p className="text-xs text-white/50">Allow clinic staff to view records</p>
          </div>
          <button 
            onClick={() => setConsentGiven(!consentGiven)}
            className={cn(
              "w-12 h-6 rounded-full relative transition-colors duration-300",
              consentGiven ? "bg-teal-500" : "bg-white/20"
            )}
          >
            <motion.div 
              className="w-4 h-4 bg-white rounded-full absolute top-1"
              animate={{ left: consentGiven ? '26px' : '4px' }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>
      </div>
      
      <div className="space-y-6 relative">
        {!consentGiven && (
          <div className="absolute inset-0 z-10 bg-navy-900/60 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center border border-coral-500/30">
            <div className="w-16 h-16 rounded-full bg-coral-500/20 flex items-center justify-center mb-4">
              <ShieldAlert className="w-8 h-8 text-coral-400" />
            </div>
            <h4 className="text-xl font-bold text-coral-400 mb-2">Consent Revoked</h4>
            <p className="text-white/70 text-center max-w-md">
              Your medical records are currently locked and cannot be viewed by clinic staff. Toggle consent to restore access.
            </p>
          </div>
        )}

        {MOCK_PRESCRIPTIONS.filter(p => p.patientId === MOCK_USER.patient.id).map(rx => (
          <div key={rx.id} className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-lg">Prescription</h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/10 text-white/70">{rx.id}</span>
                </div>
                <p className="text-sm text-white/60">{format(new Date(rx.date), 'MMM dd, yyyy')} • {rx.doctorName}</p>
              </div>
              <span className={cn(
                "px-3 py-1 rounded-full text-xs font-medium",
                rx.status === 'Dispensed' ? "bg-green-400/20 text-green-400" : "bg-amber-400/20 text-amber-400"
              )}>
                {rx.status}
              </span>
            </div>
            
            <div className="mt-4 space-y-3">
              {rx.medications.map((med, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-navy-900/50 border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-teal-400"></div>
                    <div>
                      <p className="font-medium">{med.name}</p>
                      <p className="text-xs text-white/50">{med.dosage} • {med.frequency}</p>
                    </div>
                  </div>
                  <div className="text-sm text-white/70">{med.duration}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [clinic, setClinic] = useState('');
  const [doctor, setDoctor] = useState('');
  const [slot, setSlot] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setClinic('');
      setDoctor('');
      setSlot('');
      setIsConfirming(false);
    }
  }, [isOpen]);

  const handleConfirm = () => {
    setIsConfirming(true);
    setTimeout(() => {
      setIsConfirming(false);
      setStep(4);
    }, 1500);
  };

  const clinics = ['HealthHub Central', 'HealthHub North', 'HealthHub South'];
  const doctors = ['Dr. Marcus Chen (Cardiology)', 'Dr. Sarah Smith (General Practice)', 'Dr. Emily Chen (Pediatrics)'];
  const slots = ['Today, 2:00 PM', 'Today, 4:30 PM', 'Tomorrow, 10:00 AM', 'Tomorrow, 1:15 PM'];

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="glass-panel w-full max-w-lg flex flex-col rounded-3xl relative overflow-hidden"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center shrink-0">
              <h3 className="font-heading font-bold text-xl flex items-center gap-2">
                <Calendar className="w-5 h-5 text-teal-400" />
                Book Appointment
              </h3>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white/50" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              {/* Step indicator */}
              {step < 4 && (
                <div className="flex items-center justify-between mb-8 relative">
                  <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-white/10 -z-10"></div>
                  {[1, 2, 3].map(s => (
                    <div key={s} className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors",
                      step >= s ? "bg-teal-500 text-navy-900" : "bg-navy-800 border border-white/20 text-white/50"
                    )}>
                      {s}
                    </div>
                  ))}
                </div>
              )}

              {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h4 className="font-bold mb-4">Select Clinic</h4>
                  <div className="space-y-3">
                    {clinics.map(c => (
                      <button 
                        key={c}
                        onClick={() => { setClinic(c); setStep(2); }}
                        className={cn(
                          "w-full p-4 rounded-xl border text-left transition-all",
                          clinic === c ? "bg-teal-500/20 border-teal-500 text-teal-400" : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <button onClick={() => setStep(1)} className="text-sm text-teal-400 mb-4 flex items-center gap-1 hover:underline">
                    &larr; Back to Clinics
                  </button>
                  <h4 className="font-bold mb-4">Select Doctor at {clinic}</h4>
                  <div className="space-y-3">
                    {doctors.map(d => (
                      <button 
                        key={d}
                        onClick={() => { setDoctor(d); setStep(3); }}
                        className={cn(
                          "w-full p-4 rounded-xl border text-left transition-all",
                          doctor === d ? "bg-teal-500/20 border-teal-500 text-teal-400" : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <button onClick={() => setStep(2)} className="text-sm text-teal-400 mb-4 flex items-center gap-1 hover:underline">
                    &larr; Back to Doctors
                  </button>
                  <h4 className="font-bold mb-4">Select Slot for {doctor}</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {slots.map(s => (
                      <button 
                        key={s}
                        onClick={() => setSlot(s)}
                        className={cn(
                          "p-3 rounded-xl border text-center transition-all text-sm",
                          slot === s ? "bg-teal-500/20 border-teal-500 text-teal-400" : "bg-white/5 border-white/10 hover:bg-white/10"
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  
                  <button 
                    disabled={!slot || isConfirming}
                    onClick={handleConfirm}
                    className="w-full mt-8 p-4 rounded-xl bg-teal-500 text-navy-900 font-bold hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    {isConfirming ? (
                      <><Loader2 className="w-5 h-5 animate-spin" /> Confirming...</>
                    ) : (
                      'Confirm Booking'
                    )}
                  </button>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-teal-500/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-teal-400" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Booking Confirmed!</h4>
                  <p className="text-white/70 mb-8">Your appointment has been successfully scheduled.</p>
                  
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left mb-8 space-y-4">
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Clinic</p>
                      <p className="font-medium text-white">{clinic}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Doctor</p>
                      <p className="font-medium text-white">{doctor}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-wider mb-1">Date &amp; Time</p>
                      <p className="font-medium text-white">{slot}</p>
                    </div>
                  </div>

                  <button 
                    onClick={onClose}
                    className="w-full p-4 rounded-xl bg-teal-500 text-navy-900 font-bold hover:bg-teal-400 transition-all"
                  >
                    Done
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}