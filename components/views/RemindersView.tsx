import React, { useState } from 'react';
import { Reminder } from '@/src/types';
import { parseReminders } from '@/src/services/geminiService';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Circle, Loader2, Pill, PlusCircle, Calendar as CalendarIcon, Clock, Edit } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const RemindersView = () => {
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', title: 'Amoxicillin (Antibiotic)', timeOfDay: 'Morning', notes: 'Take with food. 500mg.', completed: false },
    { id: '2', title: 'Lisinopril (Blood Pressure)', timeOfDay: 'Afternoon', notes: '10mg.', completed: false },
    { id: '3', title: 'Vitamin D3', timeOfDay: 'Morning', notes: '1000 IU.', completed: true }
  ]);
  
  // AI Form
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Manual Form
  const [manualName, setManualName] = useState("");
  const [manualDosage, setManualDosage] = useState("");
  const [manualTime, setManualTime] = useState("");

  const handleParse = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    try {
      const parsed = await parseReminders(inputText);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const newRems = parsed.map((p: any) => ({
          id: Math.random().toString(36).substr(2, 9),
          title: p.title || 'Untitled Reminder',
          timeOfDay: p.timeOfDay || 'Any time',
          notes: p.notes || '',
          completed: false
        }));
        setReminders(prev => [...newRems, ...prev]);
        setInputText("");
      } else {
        alert("Could not find any clear instructions in that text. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Error understanding the text.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualAdd = () => {
    if (!manualName.trim()) return;
    const newRem: Reminder = {
      id: Math.random().toString(36).substr(2, 9),
      title: manualName,
      timeOfDay: manualTime || 'Morning',
      notes: manualDosage,
      completed: false
    };
    setReminders(prev => [...prev, newRem]);
    setManualName("");
    setManualDosage("");
    setManualTime("");
  };

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => 
      r.id === id ? { ...r, completed: !r.completed } : r
    ));
  };

  const mornings = reminders.filter(r => r.timeOfDay.toLowerCase().includes('morning') || r.timeOfDay.includes('AM'));
  const afternoons = reminders.filter(r => r.timeOfDay.toLowerCase().includes('afternoon') || r.timeOfDay.includes('PM'));
  const others = reminders.filter(r => !mornings.includes(r) && !afternoons.includes(r));

  const renderList = (list: Reminder[], title: string, icon: React.ReactNode) => {
    if (list.length === 0) return null;
    return (
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4 text-slate-800">
          {icon}
          <h3 className="text-2xl font-bold">{title}</h3>
        </div>
        <div className="space-y-4">
          {list.map(reminder => (
            <div 
              key={reminder.id}
              onClick={() => toggleReminder(reminder.id)}
              className={`cursor-pointer transition-all border-4 rounded-3xl p-6 flex items-center gap-6 ${
                reminder.completed 
                  ? 'bg-slate-100 border-slate-200 opacity-60' 
                  : 'bg-white border-blue-200 shadow-sm hover:bg-blue-50 hover:border-blue-300'
              }`}
            >
              <div className="flex-shrink-0 text-blue-600">
                {reminder.completed ? <CheckCircle2 className="w-12 h-12 text-emerald-500" /> : <Circle className="w-12 h-12" />}
              </div>
              <div className="flex-1">
                <h4 className={`text-2xl font-bold mb-1 ${reminder.completed ? 'line-through text-slate-500' : 'text-slate-900'}`}>{reminder.title}</h4>
                <div className="flex items-center gap-3 text-lg">
                  {reminder.notes && <span className="text-slate-500 font-medium">{reminder.notes}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col lg:flex-row gap-12 border-b border-slate-200 pb-12">
        <div className="flex-1">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
            <div className="bg-blue-100 p-6 rounded-full text-blue-600">
              <Pill className="w-12 h-12 md:w-16 md:h-16" />
            </div>
            <div className="text-center md:text-left space-y-2 flex-1">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Medications</h2>
              <p className="text-xl md:text-2xl text-slate-600 leading-relaxed">
                Track your daily medications. Tap a reminder to cross it off.
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <Tabs defaultValue="manual" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-slate-100 p-1 rounded-2xl h-auto">
              <TabsTrigger value="manual" className="text-lg py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm">Manual Add</TabsTrigger>
              <TabsTrigger value="ai" className="text-lg py-3 rounded-xl data-[state=active]:bg-white data-[state=active]:shadow-sm">Scan Doctor Note</TabsTrigger>
            </TabsList>
            
            <TabsContent value="manual" className="space-y-4">
              <Input 
                value={manualName} onChange={(e) => setManualName(e.target.value)}
                placeholder="Medication Name (e.g. Aspirin)" className="text-lg py-6 rounded-xl border-slate-200"
              />
              <div className="grid grid-cols-2 gap-4">
                <Input 
                  value={manualDosage} onChange={(e) => setManualDosage(e.target.value)}
                  placeholder="Dosage (e.g. 1 pill)" className="text-lg py-6 rounded-xl border-slate-200"
                />
                <Input 
                  value={manualTime} onChange={(e) => setManualTime(e.target.value)}
                  placeholder="Time (Morning/Evening)" className="text-lg py-6 rounded-xl border-slate-200"
                />
              </div>
              <Button onClick={handleManualAdd} disabled={!manualName.trim()} className="w-full text-lg py-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold h-auto">
                <PlusCircle className="w-6 h-6 mr-2" /> Add Medication
              </Button>
            </TabsContent>

            <TabsContent value="ai" className="space-y-4">
              <Textarea 
                value={inputText} onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste instructions: 'Take 1 aspirin every morning...'"
                className="text-lg p-4 rounded-xl min-h-[120px] bg-slate-50 border-slate-200"
              />
              <Button onClick={handleParse} disabled={isLoading || !inputText.trim()} className="w-full text-lg py-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-auto">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Edit className="w-6 h-6 mr-2" />}
                {isLoading ? "Reading..." : "Auto-Extract Reminders"}
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-3xl font-bold text-slate-800 mb-8 border-b border-slate-200 pb-4">Today's Schedule</h3>
        
        {reminders.length === 0 ? (
          <div className="text-center p-12 py-20 border-4 border-dashed border-slate-200 rounded-3xl">
            <p className="text-3xl font-medium text-slate-400">No medications scheduled. Great job!</p>
          </div>
        ) : (
          <>
            {renderList(mornings, "Morning", <Clock className="w-8 h-8 text-amber-500" />)}
            {renderList(afternoons, "Afternoon & Evening", <Clock className="w-8 h-8 text-indigo-500" />)}
            {renderList(others, "Other Times", <CalendarIcon className="w-8 h-8 text-slate-500" />)}
          </>
        )}
      </div>
    </div>
  );
}
