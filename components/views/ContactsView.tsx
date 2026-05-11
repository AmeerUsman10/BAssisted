import React from 'react';
import { Phone, Video, MessageSquare, UserCircle2 } from 'lucide-react';

export const ContactsView = () => {
  const contacts = [
    { name: "Siobhan (Daughter)", phone: "087 123 4567", relation: "Family" },
    { name: "Declan (Son)", phone: "085 987 6543", relation: "Family" },
    { name: "Dr. O'Connor", phone: "091 555 0199", relation: "Doctor" }
  ];

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row items-center gap-6 mb-12 border-b border-slate-200 pb-10">
        <div className="bg-indigo-100 p-6 rounded-full text-indigo-600">
          <UserCircle2 className="w-12 h-12 md:w-16 md:h-16" />
        </div>
        <div className="text-center md:text-left space-y-2 flex-1">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Family & Friends</h2>
          <p className="text-xl md:text-2xl text-slate-600">Tap a button to call or message your loved ones.</p>
        </div>
      </div>

      <div className="space-y-6">
        {contacts.map((contact, idx) => (
          <div key={idx} className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-slate-200 flex flex-col md:flex-row items-start md:items-center gap-6 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-6 w-full md:w-auto flex-1">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-slate-50">
                <UserCircle2 className="w-14 h-14 text-slate-400" />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1">{contact.name}</h3>
                <p className="text-xl text-slate-500 font-medium">{contact.relation}</p>
                <p className="text-lg font-mono text-slate-400 mt-2">{contact.phone}</p>
              </div>
            </div>
            
            <div className="flex gap-4 w-full md:w-auto mt-4 md:mt-0">
              <a 
                href={`facetime:${contact.phone.replace(/\s/g, '')}`}
                className="flex-1 md:w-24 bg-purple-100 hover:bg-purple-200 text-purple-700 py-4 px-6 md:px-0 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors"
                title="Video Call"
              >
                <Video className="w-8 h-8" />
                <span className="font-bold hidden md:block text-sm">Video</span>
              </a>
              <a 
                href={`sms:${contact.phone.replace(/\s/g, '')}`}
                className="flex-1 md:w-24 bg-blue-100 hover:bg-blue-200 text-blue-700 py-4 px-6 md:px-0 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors"
                title="Message"
              >
                <MessageSquare className="w-8 h-8" />
                <span className="font-bold hidden md:block text-sm">Message</span>
              </a>
              <a 
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="flex-1 md:w-32 bg-emerald-500 hover:bg-emerald-600 text-white py-4 px-6 md:px-0 rounded-2xl flex flex-col items-center justify-center gap-2 transition-colors shadow-md"
                title="Call"
              >
                <Phone className="w-10 h-10" />
                <span className="font-bold hidden md:block">Call</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
