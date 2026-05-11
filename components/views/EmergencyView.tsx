import React, { useState } from 'react';
import { Phone, AlertCircle, Home, HeartPulse, UserCircle2, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const EmergencyView = () => {
  const [sosSent, setSosSent] = useState(false);
  const [locationError, setLocationError] = useState('');

  const contacts = [
    { title: "Emergency Services (Ambulance/Police/Fire)", number: "112", description: "Standard Irish & EU Emergency Number" },
  ];

  const personalContacts = [
    { title: "Siobhan (Daughter)", number: "087 123 4567" },
    { title: "Next Door Neighbour", number: "085 987 6543" }
  ];

  const handleSOS = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        // In a real app, this would make an API call to a backend service like Twilio to send SMS
        console.log(`SOS Alert Sent! Location: ${latitude}, ${longitude}`);
        setSosSent(true);
        setTimeout(() => setSosSent(false), 5000);
      },
      () => {
        setLocationError('Unable to retrieve your location. Please check your permissions.');
        setSosSent(true);
        setTimeout(() => setSosSent(false), 5000);
      }
    );
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row items-center gap-6 mb-8 border-b border-rose-200 pb-10">
        <div className="bg-rose-100 p-6 rounded-full text-rose-600">
          <AlertCircle className="w-12 h-12 md:w-16 md:h-16" />
        </div>
        <div className="text-center md:text-left space-y-2 flex-1">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Emergency Help</h2>
          <p className="text-xl md:text-2xl text-slate-600">Tap the SOS button to instantly alert contacts, or call a service below.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main SOS Button Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-[2.5rem] p-8 text-center shadow-sm relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
          <div className="absolute top-0 right-0 w-full h-full bg-rose-50 opacity-40"></div>
          
          <h3 className="text-3xl font-bold text-slate-900 mb-2 relative z-10">Instant SOS</h3>
          <p className="text-lg text-slate-500 mb-8 max-w-xs mx-auto relative z-10">
            Sends your location to your personal emergency contacts immediately.
          </p>
          
          <button 
            onClick={handleSOS}
            disabled={sosSent}
            className={`relative z-10 w-56 h-56 md:w-64 md:h-64 rounded-full flex flex-col items-center justify-center mx-auto text-white shadow-[0_20px_50px_rgba(225,29,72,0.3)] transition-all transform active:scale-95 ${
              sosSent ? 'bg-emerald-500 shadow-emerald-500/30' : 'bg-rose-600 hover:bg-rose-700'
            }`}
          >
            {sosSent ? (
              <>
                <Send className="w-16 h-16 mb-2" />
                <span className="text-2xl font-black">SENT</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-16 h-16 md:w-20 md:h-20 mb-2" />
                <span className="text-3xl md:text-5xl font-black uppercase tracking-widest">SOS</span>
              </>
            )}
            
            {/* Ping animation effect */}
            {!sosSent && (
              <div className="absolute inset-0 rounded-full border-4 border-rose-500 animate-ping opacity-20"></div>
            )}
          </button>
          {locationError && <p className="text-rose-600 mt-6 font-semibold relative z-10">{locationError}</p>}
        </div>

        {/* Contacts column */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-500 uppercase tracking-widest px-2">Official Services</h3>
            {contacts.map((contact, i) => (
              <a
                key={i}
                href={`tel:${contact.number.replace(/\s/g, '')}`}
                className="flex items-center gap-6 p-6 md:p-8 bg-white border border-slate-200 rounded-[2rem] shadow-sm hover:border-rose-300 hover:shadow-md transition-all group"
              >
                <div className="bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors p-5 rounded-2xl flex-shrink-0">
                  <Phone className="w-10 h-10" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{contact.title}</h3>
                  <p className="text-3xl text-rose-600 font-extrabold tracking-tight">{contact.number}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-500 uppercase tracking-widest px-2">Your Contacts</h3>
            {personalContacts.map((contact, i) => (
              <a
                key={i}
                href={`tel:${contact.number.replace(/\s/g, '')}`}
                className="flex items-center gap-6 p-6 md:p-8 bg-white border border-slate-200 rounded-[2rem] shadow-sm hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <div className="bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors p-5 rounded-2xl flex-shrink-0">
                  <Phone className="w-10 h-10" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{contact.title}</h3>
                  <p className="text-2xl text-indigo-600 font-extrabold tracking-tight">{contact.number}</p>
                </div>
              </a>
            ))}
          </div>
          
        </div>
      </div>
    </div>
  );
}
