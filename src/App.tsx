import React, { useState } from 'react';
import { ViewState } from '@/src/types';
import { CompanionView } from '@/components/views/CompanionView';
import { EmergencyView } from '@/components/views/EmergencyView';
import { ServicesView } from '@/components/views/ServicesView';
import { RemindersView } from '@/components/views/RemindersView';
import { ContactsView } from '@/components/views/ContactsView';

import { Phone, Bot, Pill, MapPin, ArrowLeft, HeartPulse, Users, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 font-sans selection:bg-emerald-200 flex flex-col">
      {/* Top Banner / Header */}
      <header className="bg-white border border-slate-200 shadow-sm p-6 m-6 rounded-3xl sticky top-6 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">S</div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-emerald-900 font-serif">Sláinte Assist</h1>
              <p className="text-base font-bold text-slate-500">Galway, Ireland</p>
            </div>
          </div>
          
          {currentView !== 'home' ? (
            <Button
              onClick={() => setCurrentView('home')}
              className="text-xl h-auto py-4 px-8 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-bold flex items-center gap-3"
            >
              <ArrowLeft className="w-8 h-8" />
              Main Menu
            </Button>
          ) : (
            <div className="hidden md:flex items-center gap-6">
              <div className="text-right">
                <p className="text-base text-slate-500 font-medium">Fáilte ar ais,</p>
                <p className="text-2xl font-bold">Mary</p>
              </div>
              <div className="w-16 h-16 rounded-3xl bg-slate-200 border-4 border-emerald-500 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-600 text-xs text-center leading-tight">PHOTO</div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 px-6 pb-6 w-full max-w-[1400px] mx-auto">
        {currentView === 'home' && (
          <div className="space-y-6 md:space-y-0 h-full">
            <div className="text-center mb-10 md:hidden">
              <h2 className="text-5xl font-serif font-black text-slate-900 tracking-tight mb-3 mt-4">Welcome</h2>
              <p className="text-2xl font-medium text-slate-600">Please tap a button below to choose.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-6 h-full min-h-[850px]">
              
              {/* AI Companion Card (Main Focus) */}
              <button 
                onClick={() => setCurrentView('companion')}
                className="col-span-1 md:col-span-6 md:row-span-4 bg-emerald-900 text-white rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden flex flex-col justify-between items-start text-left hover:scale-[1.01] active:scale-95 transition-transform"
              >
                <div className="relative z-10 w-full">
                  <div className="flex items-center gap-3 mb-8">
                    <span className="px-4 py-2 bg-emerald-400/20 rounded-full text-sm font-bold uppercase tracking-widest text-emerald-300 border border-emerald-400/30">Aisling AI Companion</span>
                  </div>
                  <h3 className="text-4xl lg:text-5xl font-light leading-tight font-serif text-emerald-50">
                    "Would you like me to read the <span className="font-bold italic">Irish Independent</span> headlines to you?"
                  </h3>
                </div>
                
                <div className="flex items-end justify-between relative z-10 w-full mt-12 md:mt-0">
                  <div className="flex gap-2">
                    <div className="w-3 h-10 bg-emerald-400/40 rounded-full"></div>
                    <div className="w-3 h-16 bg-emerald-400/60 rounded-full"></div>
                    <div className="w-3 h-20 bg-emerald-400 rounded-full"></div>
                    <div className="w-3 h-12 bg-emerald-400/50 rounded-full"></div>
                  </div>
                  <div className="bg-white text-emerald-900 px-8 py-5 rounded-2xl font-black text-2xl shadow-xl flex items-center gap-3">
                    <Bot className="w-8 h-8 text-emerald-600" />
                    Tap to Chat
                  </div>
                </div>
                
                {/* Abstract background pattern */}
                <div className="absolute -right-20 -bottom-20 w-[600px] h-[600px] bg-emerald-800 rounded-full blur-3xl opacity-50"></div>
                
              </button>

              {/* Medication Reminder Card */}
              <button 
                onClick={() => setCurrentView('reminders')}
                className="col-span-1 md:col-span-3 md:row-span-4 bg-white rounded-[2.5rem] p-8 shadow-sm border-2 border-slate-200 flex flex-col items-start text-left hover:border-blue-300 hover:shadow-md active:scale-95 transition-all"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
                    <Pill className="w-10 h-10" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-2xl font-serif">Medication</h3>
                </div>
                
                <div className="space-y-4 w-full flex-1">
                  <div className="p-6 bg-blue-50 border-l-8 border-blue-500 rounded-2xl rounded-l-none w-full shadow-sm">
                    <p className="text-sm font-black text-blue-700 uppercase tracking-widest mb-1">Upcoming</p>
                    <p className="text-2xl font-bold text-slate-900 mb-1">Check Schedule</p>
                    <p className="text-lg font-medium text-slate-600">Tap to see reminders</p>
                  </div>
                  <div className="p-6 bg-slate-50 border-2 border-slate-100 rounded-2xl w-full">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Add New</p>
                    <p className="text-xl font-bold text-slate-700">Add Reminder</p>
                  </div>
                </div>
                
                <div className="w-full py-5 bg-slate-100 rounded-2xl font-bold text-slate-700 mt-6 text-center text-xl hover:bg-slate-200 transition-colors">Open Reminders</div>
              </button>

              {/* Family & Comms Card */}
              <button 
                onClick={() => setCurrentView('contacts')}
                className="col-span-1 md:col-span-3 md:row-span-2 bg-indigo-50 rounded-[2.5rem] p-8 border border-indigo-200 flex flex-col items-start justify-center text-left hover:shadow-md hover:border-indigo-300 active:scale-95 transition-all relative overflow-hidden"
              >
                <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-100 rounded-full blur-2xl opacity-60"></div>
                <div className="flex justify-between items-start w-full relative z-10">
                  <div>
                    <h3 className="text-indigo-800 font-bold text-xl mb-3 font-serif">Family & Friends</h3>
                    <p className="text-3xl font-bold text-indigo-950 leading-tight">Call Siobhan</p>
                    <p className="text-lg text-indigo-700 font-medium mt-2">Daughter • <span className="font-bold text-rose-500">2 Missed</span></p>
                  </div>
                  <div className="text-indigo-600 bg-white shadow-sm p-4 rounded-2xl border border-indigo-100">
                    <Users className="w-10 h-10" />
                  </div>
                </div>
              </button>

              {/* Local Services Card */}
              <button 
                onClick={() => setCurrentView('services')}
                className="col-span-1 md:col-span-3 md:row-span-2 bg-amber-50 rounded-[2.5rem] p-8 border border-amber-200 flex flex-col items-start justify-center text-left hover:shadow-md hover:border-amber-300 active:scale-95 transition-all relative overflow-hidden"
              >
                 <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-amber-100 rounded-full blur-2xl opacity-60"></div>
                <div className="flex justify-between items-start w-full relative z-10">
                  <div>
                    <h3 className="text-amber-800 font-bold text-xl mb-3 font-serif">Local Support</h3>
                    <p className="text-3xl font-bold text-amber-950 leading-tight">HSE & ALONE</p>
                    <p className="text-lg text-amber-700 font-medium mt-2">Find Help in Ireland</p>
                  </div>
                  <div className="text-amber-600 bg-white shadow-sm p-4 rounded-2xl border border-amber-100">
                    <MapPin className="w-10 h-10" />
                  </div>
                </div>
              </button>

              {/* Emergency SOS Card */}
              <button 
                onClick={() => setCurrentView('emergency')}
                className="col-span-1 md:col-span-12 md:row-span-2 bg-rose-600 rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between text-white shadow-xl hover:bg-rose-700 active:scale-95 transition-colors overflow-hidden relative group"
              >
                <div className="flex items-center gap-8 relative z-10">
                   <div className="w-24 h-24 bg-white shadow-lg rounded-full flex items-center justify-center flex-shrink-0 animate-pulse border-4 border-rose-300">
                     <AlertCircle className="w-12 h-12 text-rose-600" />
                   </div>
                   <div className="text-left hidden md:block">
                     <h3 className="text-5xl font-black uppercase tracking-tighter mb-2">Emergency SOS & Help</h3>
                     <p className="text-2xl font-medium text-rose-100">Send Location • Call Emergency Services (112 / 999)</p>
                   </div>
                </div>

                <div className="bg-white text-rose-600 px-10 py-6 rounded-full font-black text-3xl uppercase tracking-widest relative z-10 mt-6 md:mt-0 shadow-lg group-hover:scale-105 transition-transform">
                  Tap for Help
                </div>

                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-500 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
              </button>
              
            </div>
          </div>
        )}

        {currentView === 'companion' && <CompanionView />}
        {currentView === 'emergency' && <EmergencyView />}
        {currentView === 'services' && <ServicesView />}
        {currentView === 'reminders' && <RemindersView />}
        {currentView === 'contacts' && <ContactsView />}

      </main>
    </div>
  );
}

