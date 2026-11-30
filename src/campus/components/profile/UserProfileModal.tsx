import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../../types/chat';
import {
  X,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Globe,
  ExternalLink,
  CalendarClock,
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
  const isStaff = isDoctor || isTA;

  const handleMessageClick = () => {
    if (onSendMessage) {
      onSendMessage(user);
    } else {
      navigate(`/student/campus/chat?dm=${user.id}`);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${user.name}'s Profile`}
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4 z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 text-xs"
      >
        {/* Clean Cover Banner */}
        <div className="h-24 w-full relative bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900">
          {user.coverImage && (
            <img
              src={user.coverImage}
              alt="Cover"
              className="w-full h-full object-cover opacity-75"
            />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-3 right-3 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pb-5 space-y-4">
          {/* Avatar overlapping banner */}
          <div className="flex items-end justify-between gap-3 -mt-10 relative z-10">
            <div className="relative shrink-0">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-20 h-20 rounded-2xl object-cover ring-4 ring-white shadow-md bg-slate-100"
              />
            </div>

            <span className="text-[11px] text-slate-500 font-medium truncate max-w-[200px]">
              {user.faculty}
            </span>
          </div>

          {/* Name & Role */}
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 leading-tight">{user.name}</h3>
            {user.nameAr && (
              <p className="text-[11px] text-slate-400 font-medium">{user.nameAr}</p>
            )}
            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              {isDoctor && (
                <span className="bg-violet-50 text-violet-700 border border-violet-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Professor
                </span>
              )}
              {isTA && (
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Teaching Assistant
                </span>
              )}
              {!isStaff && (
                <span className="bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  Student • Level {user.level || 3}
                </span>
              )}
              <span className="text-[11px] text-slate-500">
                {user.department} • {user.faculty}
              </span>
            </div>
          </div>

          {/* Bio */}
          {user.bio && <p className="text-xs text-slate-600 leading-relaxed">{user.bio}</p>}

          {/* Professor / TA Office Hours */}
          {isStaff && (user.officeHours || user.officeLocation) && (
            <div className="p-3.5 bg-blue-50/60 border border-blue-200/80 rounded-xl space-y-1.5 text-slate-800">
              <span className="font-bold text-[11px] text-blue-800 uppercase tracking-wider block">
                Office Hours & Location
              </span>
              {user.officeHours && (
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{user.officeHours}</span>
                </div>
              )}
              {user.officeLocation && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{user.officeLocation}</span>
                </div>
              )}
            </div>
          )}

          {/* Social & Contact Links */}
          {(user.email || user.linkedin || user.github) && (
            <div className="flex flex-wrap items-center gap-2">
              {user.email && (
                <a
                  href={`mailto:${user.email}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span>{user.email}</span>
                </a>
              )}
              {user.linkedin && (
                <a
                  href={user.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-700 font-semibold"
                >
                  <Globe className="w-3.5 h-3.5 text-blue-600" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              )}
              {user.github && (
                <a
                  href={user.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-blue-700 font-semibold"
                >
                  <Globe className="w-3.5 h-3.5 text-slate-600" />
                  <span>GitHub / Portfolio</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleMessageClick}
              className="flex-1 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Message</span>
            </button>

            {isStaff && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate('/student/campus/office-hours');
                }}
                className="h-10 px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CalendarClock className="w-4 h-4 text-blue-600" />
                <span>Book Office Hours</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
