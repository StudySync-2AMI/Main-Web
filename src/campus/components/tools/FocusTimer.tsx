import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, CheckCircle, Plus, Trash2, StickyNote } from 'lucide-react';

export const FocusTimer: React.FC = () => {
  // 25 minutes = 1500 seconds
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(3);

  // Quick notes
  const [notes, setNotes] = useState<string[]>([
    'Review CS301 Dynamic Programming recurrence formula before quiz',
    'Submit Lab 4 C++ zip file to TA portal',
    'Register for Spring 2027 classes on the SIS Portal',
  ]);
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    let interval: any = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isActive) {
      setIsActive(false);
      setCompletedSessions((prev) => prev + 1);
      alert('Pomodoro Focus Sprint Complete! Take a 5-minute breather.');
    }
    return () => clearInterval(interval);
  }, [isActive, secondsLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setSecondsLeft(25 * 60);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setNotes([...notes, newNote.trim()]);
    setNewNote('');
  };

  const handleDeleteNote = (idx: number) => {
    setNotes(notes.filter((_, i) => i !== idx));
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-slate-50 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Focus & Daily Companion</h2>
        <p className="text-xs text-slate-500 mt-1">
          Pomodoro focus sessions, daily study streak, and instant scratchpad notes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pomodoro Timer Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col items-center justify-center text-center">
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            Pomodoro Focus Sprint
          </span>

          <div className="text-6xl font-black text-slate-800 tracking-tight font-mono my-4">
            {formatTime(secondsLeft)}
          </div>

          <p className="text-xs text-slate-500 mb-6">
            Keep your momentum going. 25 minutes of deep focus, zero distractions.
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTimer}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white shadow-md transition-all ${
                isActive
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-teal-600 hover:bg-teal-700'
              }`}
            >
              {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isActive ? 'Pause Sprint' : 'Start Focus'}</span>
            </button>

            <button
              onClick={resetTimer}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-100 w-full flex items-center justify-around text-xs text-slate-500">
            <div>
              <span className="block font-bold text-slate-800 text-base">{completedSessions}</span>
              <span>Sprints Today</span>
            </div>
            <div>
              <span className="block font-bold text-teal-600 text-base">75 min</span>
              <span>Deep Work</span>
            </div>
            <div>
              <span className="block font-bold text-emerald-600 text-base">🔥 5 Days</span>
              <span>Study Streak</span>
            </div>
          </div>
        </div>

        {/* Quick Notes / Scratchpad */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <StickyNote className="w-4 h-4 text-teal-600" />
              <h3 className="font-bold text-sm text-slate-800">Quick Academic Scratchpad</h3>
            </div>
            <span className="text-xs text-slate-400">{notes.length} notes</span>
          </div>

          <form onSubmit={handleAddNote} className="flex gap-2 mb-4">
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Jot down a quick thought or reminder..."
              className="flex-1 text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              disabled={!newNote.trim()}
              className="px-3 py-2 bg-teal-600 text-white rounded-lg text-xs font-semibold hover:bg-teal-700 disabled:opacity-40"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          <div className="flex-1 overflow-y-auto space-y-2">
            {notes.map((note, idx) => (
              <div
                key={idx}
                className="group flex items-start justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-300 transition-colors text-xs text-slate-700"
              >
                <span>{note}</span>
                <button
                  onClick={() => handleDeleteNote(idx)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 rounded transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

