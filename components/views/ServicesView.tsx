import React from 'react';
import { Landmark, MapPin, Phone, ExternalLink, HeartHandshake, ShieldQuestion } from 'lucide-react';

export const ServicesView = () => {
  const services = [
    {
      title: "ALONE Ireland",
      desc: "Charity that supports older people to age at home. Call for friendship, support, and practical help.",
      phone: "0818 222 024",
      link: "https://alone.ie",
      icon: <HeartHandshake className="text-pink-600 w-12 h-12" />
    },
    {
      title: "HSE Services for Older People",
      desc: "Information on health services, Fair Deal scheme, and home support services from the Health Service Executive.",
      phone: "1800 700 700",
      link: "https://www.hse.ie/eng/services/list/4/olderpeople/",
      icon: <Landmark className="text-emerald-600 w-12 h-12" />
    },
    {
      title: "Citizens Information",
      desc: "Find information on your rights, state pensions, and social welfare benefits.",
      phone: "0818 07 4000",
      link: "https://www.citizensinformation.ie",
      icon: <ShieldQuestion className="text-blue-600 w-12 h-12" />
    },
    {
      title: "Age Action",
      desc: "Advocacy organisation for older people, promoting equality and offering computer training (Getting Started).",
      phone: "01 475 6989",
      link: "https://www.ageaction.ie",
      icon: <MapPin className="text-amber-600 w-12 h-12" />
    }
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row items-center gap-6 mb-12 border-b border-slate-200 pb-10">
        <div className="bg-amber-100 p-6 rounded-full text-amber-600">
          <MapPin className="w-12 h-12 md:w-16 md:h-16" />
        </div>
        <div className="text-center md:text-left space-y-2 flex-1">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Local Support</h2>
          <p className="text-xl md:text-2xl text-slate-600">Quick access to essential services and support groups.</p>
        </div>
      </div>

      <div className="grid gap-8 grid-cols-1 lg:grid-cols-2">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200 flex flex-col h-full hover:border-emerald-300 hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-6">
              <div className="bg-slate-50 p-4 rounded-2xl">
                {service.icon}
              </div>
            </div>
            
            <h3 className="text-3xl font-bold text-slate-900 mb-4">{service.title}</h3>
            <p className="text-xl text-slate-600 leading-relaxed mb-8 flex-1">{service.desc}</p>
            
            <div className="flex gap-4 w-full mt-auto">
              <a 
                href={`tel:${service.phone.replace(/\s/g, '')}`} 
                className="flex-1 flex flex-col items-center justify-center gap-2 bg-emerald-100 text-emerald-800 text-xl font-bold py-5 rounded-2xl active:bg-emerald-200 hover:bg-emerald-200 transition-colors"
              >
                <Phone className="w-8 h-8" />
                Call Now
              </a>
              
              <a 
                href={service.link} 
                target="_blank" 
                rel="noreferrer" 
                className="flex-1 flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-800 text-xl font-bold py-5 rounded-2xl active:bg-slate-200 hover:bg-slate-200 transition-colors"
              >
                <ExternalLink className="w-8 h-8" />
                Website
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
