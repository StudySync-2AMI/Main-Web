import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../../types/chat';
import { 
  X, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare, 
  UserPlus, 
  Share2, 
  Globe, 
  Code2, 
  Sparkles, 
  Award, 
  BookOpen,
  Calendar,
  ExternalLink,
  Check
} from 'lucide-react';

interface UserProfileModalProps {
  user: User | null;
  onClose: () => void;
  onSendMessage?: (user: User) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  user,
  onClose,
  onSendMessage,
}) => {
  const navigate = useNavigate();
  const [invited, setInvited] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (user) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [user, onClose]);

  if (!user) return null;

  const isDoctor = user.role === 'doctor';
  const isTA = user.role === 'ta';

  const handleMessageClick = () => {
    if (onSendMessage) {
      onSendMessage(user);
    } else {
      navigate(`/student/campus/chat?dm=${user.id}`);
    }
    onClose();
  };

  const handleInviteSquad = () => {
    setInvited(true);
    setTimeout(() => setInvited(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${user.name}'s Profile`}
      className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 relative">
        {/* Cover Banner */}
        <div className="h-32 w-full relative bg-gradient-to-r from-teal-700 via-emerald-600 to-slate-900">
          {user.coverImage && (
            <img
              src={user.coverImage}
              alt="Cover"
              className="w-full h-full object-cover opacity-60"
            />
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1.5 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors backdrop-blur-xs cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile Content */}
        <div className="px-6 pb-6 pt-0 relative">
          {/* Avatar & Main Identity */}
          <div className="flex justify-between items-end -mt-12 mb-3">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-lg bg-slate-100"
              />
              <span
                className={`absolute bottom-1 right-1 w-4 h-4 rounded-full ring-2 ring-white ${
                  user.status === 'online'
                    ? 'bg-emerald-500'
                    : user.status === 'busy'
                    ? 'bg-rose-500'
                    : 'bg-slate-400'
                }`}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleMessageClick}
                aria-label={`Send direct message to ${user.name}`}
                className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message</span>
              </button>

              <button
                type="button"
                onClick={handleInviteSquad}
                aria-label={`Invite ${user.name} to study squad`}
                className={`p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  invited
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
                title={invited ? 'Invitation Sent!' : 'Invite to Study Squad'}
              >
                {invited ? <Check className="w-4 h-4 text-emerald-600" /> : <UserPlus className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Names & Role */}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-black text-slate-900">{user.name}</h3>
              {user.nameAr && (
                <span className="text-xs text-slate-500 font-semibold">({user.nameAr})</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-1">
              {isDoctor && (
                <span className="bg-purple-100 text-purple-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-purple-200">
                  Professor / Faculty Doctor
                </span>
              )}
              {isTA && (
                <span className="bg-blue-100 text-blue-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-blue-200">
                  Teaching Assistant (TA)
                </span>
              )}
              {!isDoctor && !isTA && (
                <span className="bg-teal-100 text-teal-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-teal-200">
                  Student • Level {user.level || 3}
                </span>
              )}
              <span className="text-xs text-slate-500">{user.department || user.faculty}</span>
            </div>

            {/* Custom Status Message */}
            {user.statusMessage && (
              <div className="mt-2.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 flex items-center gap-2">
                <span className="text-sm">💬</span>
                <span className="italic font-medium">{user.statusMessage}</span>
              </div>
            )}
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="text-xs text-slate-600 leading-relaxed mt-3 pt-3 border-t border-slate-100">
              {user.bio}
            </p>
          )}

          {/* Doctor / TA Office Hours Section */}
          {(user.officeHours || user.officeLocation) && (
            <div className="mt-3 p-3 bg-purple-50/60 border border-purple-200/80 rounded-2xl text-xs space-y-1.5 text-purple-950">
              <span className="font-bold text-[11px] text-purple-800 uppercase tracking-wider block">
                Office Hours & Location
              </span>
              {user.officeHours && (
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-purple-700" />
                  <span>{user.officeHours}</span>
                </div>
              )}
              {user.officeLocation && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-700" />
                  <span>{user.officeLocation}</span>
                </div>
              )}
            </div>
          )}

          {/* Badges Earned */}
          {user.badges && user.badges.length > 0 && (
            <div className="mt-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Campus Badges & Achievements
              </span>
              <div className="flex flex-wrap gap-2">
                {user.badges.map((b) => (
                  <div
                    key={b.id}
                    title={b.description}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border ${b.color}`}
                  >
                    <span>{b.icon}</span>
                    <span>{b.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills Tags */}
          {user.skills && user.skills.length > 0 && (
            <div className="mt-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Skills & Tech Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {user.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-slate-100 text-slate-700 text-[11px] font-medium px-2.5 py-0.5 rounded-lg border border-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Social Links & Meta */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2">
              {user.github && (
                <a
                  href={user.github}
                  
                  className="flex items-center gap-1 text-[11px] font-semibold text-slate-700 hover:text-teal-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200"
                  title="GitHub Profile"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {user.linkedin && (
                <a
                  href={user.linkedin}
                  
                  className="flex items-center gap-1 text-[11px] font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200"
                  title="LinkedIn Profile"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
              {user.email && (
                <a
                  href={`mailto:${user.email}`}
                  className="p-1.5 text-slate-600 hover:text-teal-600 hover:bg-slate-100 rounded-lg transition-colors"
                  title={user.email}
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>

            <div className="text-[11px] text-slate-400">
              Joined {user.joinedDate || 'Fall 2024'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
