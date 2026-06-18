import React, { useState } from 'react';
import { ChatThread, ChatMessage, ParkingSpot } from '../types';
import { 
  Car, Home, Check, ArrowRight, ArrowLeft, MessageSquare, 
  Send, Star, User, Settings, Shield, Globe, Award,
  HelpCircle, LogOut, ChevronRight, Bell, Heart, CreditCard,
  CheckCircle, ThumbsUp, Sparkles, MessageCircle, AlertCircle
} from 'lucide-react';
import { INITIAL_THREADS } from '../mockData';

// SCREEN 1: Onboarding / Role Selection Screen (Dark Navy)
export function OnboardingRoleSelect({ 
  onSelectRole,
  onSkip 
}: { 
  onSelectRole: (role: 'driver' | 'host') => void;
  onSkip: () => void;
}) {
  const [selected, setSelected] = useState<'driver' | 'host' | null>('driver');

  return (
    <div className="w-full h-full bg-brand-navy text-white p-6 flex flex-col justify-between relative pt-16">
      {/* Skip button top right */}
      <button 
        onClick={onSkip} 
        className="absolute top-10 right-6 text-brand-muted hover:text-white text-xs font-mono font-bold uppercase transition-all tracking-wider"
      >
        Skip →
      </button>

      {/* Hero introduction */}
      <div className="space-y-2 mt-4 text-center">
        <div className="inline-flex bg-brand-mint/10 p-2.5 rounded-2xl border border-brand-mint/20 text-brand-mint mb-2 animate-bounce">
          <Sparkles className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-display font-black tracking-tight text-white leading-tight">
          Welcome to SpotShare
        </h1>
        <p className="text-brand-muted text-xs mx-auto max-w-xs font-medium">
          The two-sided peer-to-peer parking marketplace for premium urban spots.
        </p>
      </div>

      {/* Role Picker Card container */}
      <div className="space-y-4 my-auto shrink-0 py-6">
        <span className="text-[10px] uppercase font-black text-brand-muted font-mono tracking-widest text-center block mb-2">choose your operating role</span>

        {/* DRIVER CARD */}
        <div 
          onClick={() => setSelected('driver')}
          className={`p-4 rounded-2xl cursor-pointer transition-all border duration-300 transform relative ${
            selected === 'driver' 
              ? 'bg-white text-brand-navy border-brand-mint ring-4 ring-brand-mint/15 scale-[1.02] shadow-xl' 
              : 'bg-white/5 text-white border-white/10 hover:border-white/20'
          }`}
        >
          {selected === 'driver' && (
            <span className="absolute top-3.5 right-3.5 bg-brand-mint text-brand-navy p-0.5 rounded-full">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          )}
          <div className="flex gap-4">
            <div className={`p-3 rounded-xl shrink-0 ${selected === 'driver' ? 'bg-brand-navy/10 text-brand-navy' : 'bg-white/10 text-white'}`}>
              <Car className="w-6 h-6 stroke-[1.75]" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-extrabold text-sm">I need parking</h3>
              <p className={`text-[11px] mt-1 leading-snug ${selected === 'driver' ? 'text-brand-muted' : 'text-neutral-400'}`}>
                Book secure gated driveways, lots, and underground bays instantly around downtown.
              </p>
            </div>
          </div>
        </div>

        {/* HOST CARD */}
        <div 
          onClick={() => setSelected('host')}
          className={`p-4 rounded-2xl cursor-pointer transition-all border duration-300 transform relative ${
            selected === 'host' 
              ? 'bg-white text-brand-navy border-brand-mint ring-4 ring-brand-mint/15 scale-[1.02] shadow-xl' 
              : 'bg-white/5 text-white border-white/10 hover:border-white/20'
          }`}
        >
          {selected === 'host' && (
            <span className="absolute top-3.5 right-3.5 bg-brand-mint text-brand-navy p-0.5 rounded-full">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          )}
          <div className="flex gap-4">
            <div className={`p-3 rounded-xl shrink-0 ${selected === 'host' ? 'bg-brand-navy/10 text-brand-navy' : 'bg-white/10 text-white'}`}>
              <Home className="w-6 h-6 stroke-[1.75]" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-extrabold text-sm">I have a space</h3>
              <p className={`text-[11px] mt-1 leading-snug ${selected === 'host' ? 'text-brand-muted' : 'text-neutral-400'}`}>
                List your vacant driveway, garage, or street space and earn passive recurring income.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Proceed button */}
      <div className="space-y-4 mt-auto pb-4 shrink-0">
        <button
          onClick={() => selected && onSelectRole(selected)}
          className="w-full bg-brand-mint text-brand-navy hover:bg-[#00B486] font-display font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg text-center transition-all active:scale-95 flex items-center justify-center gap-1.5"
        >
          <span>Continue As {selected === 'driver' ? 'Driver' : 'Host'}</span>
          <ArrowRight className="w-4 h-4 text-brand-navy" />
        </button>
        <span className="text-[10px] text-center text-brand-muted font-mono block">Secured client platform · Ver. 1.0.4</span>
      </div>
    </div>
  );
}

// SCREEN 12: In-App Messaging & Standard Chat screen
export function MessageThread() {
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [typedMsg, setTypedMsg] = useState('');

  const activeThread = threads.find(t => t.id === selectedThreadId);

  function handleSend() {
    if (!typedMsg.trim() || !selectedThreadId) return;

    // Append new chat message
    const newMsg: ChatMessage = {
      sender: 'driver',
      text: typedMsg,
      time: 'Just now'
    };

    setThreads(prev => prev.map(t => {
      if (t.id === selectedThreadId) {
        return {
          ...t,
          lastMessage: typedMsg,
          messages: [...t.messages, newMsg]
        };
      }
      return t;
    }));

    setTypedMsg('');
  }

  // SCREEN A: Messaging Thread list view
  if (!selectedThreadId) {
    return (
      <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
        {/* Header */}
        <div className="px-4 pt-12 pb-3 bg-white flex items-center justify-between border-b border-gray-100 shadow-sm shrink-0">
          <h2 className="font-display font-black text-lg text-brand-navy">Conversations</h2>
          <span className="text-[10px] font-mono font-bold bg-[#00C896]/10 text-[#00A776] px-2 py-0.5 rounded-full mr-2">
            2 threads
          </span>
        </div>

        {/* Messaging threads log */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2">
          {threads.map((thread) => (
            <div
              key={thread.id}
              onClick={() => setSelectedThreadId(thread.id)}
              className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-100 hover:border-brand-mint/30 transition-all cursor-pointer flex gap-3.5 justify-between relative"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative shrink-0">
                  <img 
                    src={thread.contactAvatar} 
                    alt={thread.contactName} 
                    className="w-11 h-11 object-cover rounded-full border border-gray-150"
                    referrerPolicy="no-referrer"
                  />
                  {thread.unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-mint text-brand-navy text-[8px] font-black font-mono flex items-center justify-center border-2 border-white">
                      {thread.unreadCount}
                    </span>
                  )}
                </div>

                <div className="min-w-0 pr-4">
                  <h4 className="font-bold text-xs text-brand-navy truncate">{thread.contactName}</h4>
                  <p className="text-[10px] text-brand-muted font-mono truncate mt-0.5">{thread.spotName}</p>
                  <p className="text-[11px] text-brand-muted truncate mt-1 italic">"{thread.lastMessage}"</p>
                </div>
              </div>

              {/* Time stats info */}
              <div className="flex flex-col items-end justify-between text-right shrink-0">
                <span className="text-[9px] text-brand-muted font-mono font-bold uppercase">{thread.timestamp}</span>
                <span className="p-1 px-2 rounded-lg bg-brand-surface text-brand-navy font-mono text-[8px] font-extrabold max-w-[50px] truncate leading-none mt-1">
                  CHAT
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SCREEN B: Inside Selected Chat Thread screen
  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy">
      {/* Top chat thread info bar */}
      <div className="px-3 pt-12 pb-3.5 bg-white border-b border-gray-100 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <button 
            type="button"
            onClick={() => setSelectedThreadId(null)} 
            className="p-1 hover:bg-gray-100 rounded-lg text-brand-navy"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <img 
            src={activeThread.contactAvatar} 
            alt={activeThread.contactName} 
            className="w-8 h-8 rounded-full object-cover border shrink-0" 
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0 leading-tight">
            <h4 className="font-bold text-xs text-brand-navy truncate">{activeThread.contactName}</h4>
            <span className="text-[9px] text-[#00A776] font-semibold flex items-center gap-1">● Online host</span>
          </div>
        </div>

        <span className="bg-brand-surface text-brand-navy text-[9px] font-mono px-2 py-1 rounded">
          FAQ
        </span>
      </div>

      {/* Sticky Spot context card pinned at top of chat */}
      <div className="bg-brand-navy text-white px-4 py-2.5 flex justify-between items-center shrink-0 border-b border-white/5 shadow-md">
        <div className="min-w-0 pr-3">
          <p className="text-[9px] font-mono text-brand-mint font-bold uppercase tracking-wider leading-none">ACTIVE ESCROW SPACE</p>
          <h4 className="font-bold text-xs truncate mt-1 text-white leading-tight">{activeThread.spotName}</h4>
        </div>

        <span className="bg-white/10 border border-white/10 font-mono text-[9px] whitespace-nowrap text-white font-bold px-2.5 py-1 rounded-lg">
          {activeThread.spotDate}
        </span>
      </div>

      {/* Bubble messages logs container */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
        {activeThread.messages.map((m, idx) => {
          const isRightSide = m.sender === 'driver';
          return (
            <div key={idx} className={`flex ${isRightSide ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                isRightSide 
                  ? 'bg-brand-mint text-brand-navy rounded-tr-none' 
                  : 'bg-white text-brand-navy rounded-tl-none border border-gray-150'
              }`}>
                <p className="text-xs font-serif leading-relaxed font-sans">{m.text}</p>
                <span className={`text-[8px] font-mono mt-1 w-full block text-right leading-none ${isRightSide ? 'text-brand-navy/60' : 'text-brand-muted'}`}>
                  {m.time}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chat sending Input bar (No media upload in MVP) */}
      <div className="absolute bottom-16 inset-x-0 bg-white border-t border-gray-150 p-3 flex gap-2 items-center z-10 shrink-0 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <input 
          type="text" 
          placeholder="Type responsive chat message..."
          value={typedMsg}
          onChange={(e) => setTypedMsg(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
          className="flex-1 bg-brand-surface border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-brand-navy focus:outline-none focus:border-brand-navy font-medium"
        />

        <button
          onClick={handleSend}
          className="bg-brand-navy text-white hover:bg-brand-navy/90 p-2.5 rounded-xl transition-all shadow-md active:scale-95"
        >
          <Send className="w-4 h-4 text-brand-mint" />
        </button>
      </div>
    </div>
  );
}

// SCREEN 13: Ratings & Review Screen (Post parking Trigger)
export function RatingsReview({ 
  onSubmitted 
}: { 
  onSubmitted: () => void; 
}) {
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [commentText, setCommentText] = useState('');
  const [isDone, setIsDone] = useState(false);

  // Category tags chips choices
  const tagChoices = ['Easy Access', 'Clean space', 'Safe Bay', 'Good Value', 'Accurate description', 'Quick response'];

  function handleTagToggle(tag: string) {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  }

  function handleSubmit() {
    setIsDone(true);
    setTimeout(() => {
      onSubmitted(); 
    }, 1800);
  }

  if (isDone) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center text-center p-6 bg-brand-navy text-white text-xs space-y-4">
        <div className="w-16 h-16 rounded-full bg-brand-mint/15 flex items-center justify-center animate-bounce">
          <CheckCircle className="w-10 h-10 text-brand-mint stroke-[2.5]" />
        </div>
        <div>
          <h3 className="font-display font-black text-base text-white">Review Submitted!</h3>
          <p className="text-brand-muted mt-1 leading-snug">Thanks for helping keep SpotShare safe and accountable for drivers in San Francisco.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="px-4 pt-12 pb-4 bg-white border-b border-gray-100 text-center shrink-0">
        <h2 className="font-display font-extrabold text-base">Rate Your Parking</h2>
        <p className="text-[10px] text-brand-muted font-mono uppercase tracking-widest mt-1">GATED PORT #9804</p>
      </div>

      <div className="p-4 space-y-4">
        {/* Large visual stars box */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center space-y-3">
          <span className="text-[10px] font-mono font-bold text-brand-muted uppercase block tracking-wider">HOW WAS YOUR EXPERIENCE?</span>
          
          {/* Star click selector with highlight */}
          <div className="flex gap-2 justify-center text-3xl">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`transition-all duration-150 transform hover:scale-125 focus:outline-none ${
                  star <= rating ? 'text-brand-amber text-yellow-400' : 'text-gray-200'
                }`}
              >
                ★
              </button>
            ))}
          </div>

          <p className="text-xs text-brand-muted font-medium mt-1">
            {rating === 5 ? 'Excellent space & Host!' :
             rating === 4 ? 'Very good parking bay.' :
             rating === 3 ? 'Decent, met basic expectations.' :
             rating === 2 ? 'Had some minor issues.' :
             rating === 1 ? 'Extremely poor experience.' : 'Tap star to rate'}
          </p>
        </div>

        {/* Quick tags selection checkboxes styled as chips */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono block">Speed Tags Selection</span>
          <div className="flex flex-wrap gap-2">
            {tagChoices.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagToggle(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    active 
                      ? 'bg-brand-mint text-brand-navy border border-brand-mint shadow-sm' 
                      : 'bg-brand-surface border border-gray-200 text-brand-muted'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom text comments */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-wider text-brand-muted font-mono block">Detailed Comment (optional)</span>
          <textarea
            rows={3}
            placeholder="Add comments on secure boxes, locks, gate clearance..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="w-full bg-brand-surface border border-gray-200 rounded-xl p-3 text-xs text-brand-navy focus:outline-none focus:border-brand-navy resize-none"
          />
        </div>

        {/* SUBMIT CTA */}
        <button
          onClick={handleSubmit}
          className="w-full bg-brand-navy text-white hover:bg-neutral-800 font-display font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg transition-transform active:scale-95 text-center flex items-center justify-center gap-2"
        >
          <ThumbsUp className="w-4 h-4 text-brand-mint" />
          <span>Submit Review & Back</span>
        </button>
      </div>
    </div>
  );
}

// SCREEN 14: Profile & Settings Screen with Dual Role toggle
export function ProfileSettings({ 
  role, 
  onRoleToggle, 
  onLogout 
}: { 
  role: 'driver' | 'host';
  onRoleToggle: (newRole: 'driver' | 'host') => void;
  onLogout: () => void;
}) {
  return (
    <div className="w-full h-full flex flex-col bg-brand-surface text-brand-navy overflow-y-auto no-scrollbar">
      {/* Upper Profile Identity block */}
      <div className="bg-brand-navy text-white p-6 pt-12 text-center space-y-3 shrink-0 relative overflow-hidden">
        {/* Abstract background vector mesh glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-mint/10 rounded-full blur-3xl" />

        <div className="relative inline-block mx-auto">
          <img 
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80" 
            alt="profile" 
            className="w-16 h-16 rounded-full border-2 border-brand-mint/50 mx-auto object-cover"
            referrerPolicy="no-referrer"
          />
          <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-brand-mint border-2 border-brand-navy flex items-center justify-center" />
        </div>

        <div>
          <h2 className="text-base font-display font-black text-white">Alexander Rivera</h2>
          <p className="text-[10px] text-brand-muted font-mono uppercase font-bold tracking-widest mt-0.5">Member since Jan 2026</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 bg-white/5 border border-white/10 rounded-xl p-2.5 text-center font-mono">
          <div>
            <span className="text-[8px] text-brand-muted block uppercase font-bold">Bookings</span>
            <span className="text-sm font-black text-white">48</span>
          </div>
          <div>
            <span className="text-[8px] text-brand-muted block uppercase font-bold">Reviews</span>
            <span className="text-sm font-black text-white font-mono">12</span>
          </div>
          <div>
            <span className="text-[8px] text-brand-muted block uppercase font-bold">Avg Rating</span>
            <span className="text-sm font-black text-brand-mint font-mono">★ 4.9</span>
          </div>
        </div>
      </div>

      {/* Profile menu elements Body */}
      <div className="p-4 space-y-4 pb-24">
        {/* DUAL ROLE INTERACTIVE TOGGLE */}
        <div className="bg-white rounded-2xl p-3.5 shadow-sm border border-gray-150 flex items-center justify-between">
          <div className="min-w-0 pr-4">
            <h4 className="font-extrabold text-xs text-brand-navy uppercase tracking-wide font-mono">Switch Operating Mode</h4>
            <p className="text-[10px] text-brand-muted mt-1 font-medium leading-snug">Currently acting as a <span className="text-brand-mint font-extrabold block uppercase mt-0.5">{role} mode</span></p>
          </div>

          <button
            onClick={() => onRoleToggle(role === 'driver' ? 'host' : 'driver')}
            className={`w-14 h-8 rounded-full p-1 transition-all ${
              role === 'host' ? 'bg-brand-mint' : 'bg-brand-navy border border-gray-700'
            }`}
          >
            <div className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
              role === 'host' ? 'translate-x-6' : 'translate-x-0'
            }`} />
          </button>
        </div>

        {/* CATEGORY: ACCOUNT */}
        <div className="space-y-2">
          <span className="text-[9px] font-mono font-black uppercase text-brand-muted tracking-wider block ml-1">Account & Credentials</span>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden text-xs">
            {/* Edit profiles menu */}
            <div className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer border-b border-gray-50">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-gray-100 rounded-lg text-brand-navy">
                  <User className="w-4 h-4" />
                </div>
                <span className="font-semibold text-brand-navy">Personal Profiles</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </div>

            {/* Registered vehicle plates */}
            <div className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer border-b border-gray-50">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-gray-100 rounded-lg text-brand-navy">
                  <Car className="w-4 h-4" />
                </div>
                <span className="font-semibold text-brand-navy">Registered Vehicles</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </div>

            {/* Bill cards */}
            <div className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-gray-100 rounded-lg text-brand-navy">
                  <CreditCard className="w-4 h-4" />
                </div>
                <span className="font-semibold text-brand-navy">Payment Methods</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </div>
          </div>
        </div>

        {/* CATEGORY: PREFERENCES */}
        <div className="space-y-2">
          <span className="text-[9px] font-mono font-black uppercase text-brand-muted tracking-wider block ml-1">Preferences</span>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden text-xs">
            <div className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer border-b border-gray-50">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-gray-100 rounded-lg text-brand-navy">
                  <Bell className="w-4 h-4" />
                </div>
                <span className="font-semibold text-brand-navy">In-app Alerts & Push</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </div>

            <div className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-gray-100 rounded-lg text-brand-navy">
                  <Globe className="w-4 h-4" />
                </div>
                <span className="font-semibold text-brand-navy">Language preferences</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </div>
          </div>
        </div>

        {/* CATEGORY: SUPPORT & LEGAL */}
        <div className="space-y-2">
          <span className="text-[9px] font-mono font-black uppercase text-brand-muted tracking-wider block ml-1">Support & legal</span>
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden text-xs">
            <div className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer border-b border-gray-50">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-gray-100 rounded-lg text-brand-navy">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <span className="font-semibold text-brand-navy">Help Support Desk Center</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </div>

            <div className="p-3 hover:bg-gray-50 flex justify-between items-center cursor-pointer border-b border-gray-50">
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-gray-100 rounded-lg text-brand-navy">
                  <Shield className="w-4 h-4" />
                </div>
                <span className="font-semibold text-brand-navy">Privacy Policy & Terms</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-muted" />
            </div>

            {/* Custom sign-out link red styled */}
            <div 
              onClick={onLogout}
              className="p-3 hover:bg-rose-50 flex justify-between items-center cursor-pointer group text-brand-red"
            >
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 bg-rose-100/50 rounded-lg text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all">
                  <LogOut className="w-4 h-4" />
                </div>
                <span className="font-extrabold">Sign Out Account</span>
              </div>
              <ChevronRight className="w-4 h-4 text-brand-red" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
