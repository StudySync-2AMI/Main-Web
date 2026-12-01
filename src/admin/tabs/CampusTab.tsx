import React from 'react';
import { Channel } from '../../campus/types/chat';
import { CourseReview, LostAndFoundItem, ProjectListing } from '../../campus/types/campusLife';
import { AdminAnnouncementRow, NotifyFn } from '../types';
import { MessageSquare, Trash2 } from 'lucide-react';

interface CampusTabProps {
  channels: Channel[];
  setChannels: React.Dispatch<React.SetStateAction<Channel[]>>;
  finderPosts: ProjectListing[];
  setFinderPosts: React.Dispatch<React.SetStateAction<ProjectListing[]>>;
  lostItems: LostAndFoundItem[];
  setLostItems: React.Dispatch<React.SetStateAction<LostAndFoundItem[]>>;
  reviews: CourseReview[];
  setReviews: React.Dispatch<React.SetStateAction<CourseReview[]>>;
  announcements: AdminAnnouncementRow[];
  setAnnouncements: React.Dispatch<React.SetStateAction<AdminAnnouncementRow[]>>;
  notify: NotifyFn;
}

export const CampusTab: React.FC<CampusTabProps> = ({
  channels,
  setChannels,
  finderPosts,
  setFinderPosts,
  lostItems,
  setLostItems,
  reviews,
  setReviews,
  announcements,
  setAnnouncements,
  notify,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-blue-600" />
          <span>Chat Channels & Teams Control</span>
        </h2>
        <div className="divide-y divide-slate-100 text-xs max-h-80 overflow-y-auto">
          {channels.map((ch) => (
            <div key={ch.id} className="py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-bold text-slate-900 truncate">#{ch.name}</p>
                <p className="text-[11px] text-slate-500">
                  {ch.category} • {ch.memberCount} members
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const next = !ch.isReadOnlyForStudents;
                    setChannels((prev) =>
                      prev.map((c) => (c.id === ch.id ? { ...c, isReadOnlyForStudents: next } : c))
                    );
                    notify(
                      `#${ch.name}: ${next ? 'Read-only' : 'Writable'}`,
                      `Set #${ch.name} readOnly=${next}`
                    );
                  }}
                  className="px-2 py-1 rounded-lg border border-slate-200 text-[11px] font-semibold hover:bg-slate-100 cursor-pointer"
                >
                  {ch.isReadOnlyForStudents ? 'Unlock' : 'Read-only'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChannels((prev) => prev.filter((c) => c.id !== ch.id));
                    notify(`Deleted #${ch.name}`, `Deleted channel #${ch.name}`);
                  }}
                  className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900">
          Teammate Finder, Reviews & Announcements
        </h2>
        <div className="divide-y divide-slate-100 text-xs max-h-80 overflow-y-auto">
          {finderPosts.map((p) => (
            <div key={p.id} className="py-2 flex items-center justify-between gap-2">
              <span className="truncate font-medium">
                <strong>[Finder]</strong> {p.title}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFinderPosts((prev) => prev.filter((x) => x.id !== p.id));
                  notify('Removed post', `Removed finder post "${p.title}"`);
                }}
                className="text-rose-600 text-[11px] font-semibold cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
          {lostItems.map((l) => (
            <div key={l.id} className="py-2 flex items-center justify-between gap-2">
              <span className="truncate font-medium">
                <strong>[Lost/Found]</strong> {l.title}
              </span>
              <button
                type="button"
                onClick={() => {
                  setLostItems((prev) => prev.filter((x) => x.id !== l.id));
                  notify('Removed item', `Removed Lost & Found "${l.title}"`);
                }}
                className="text-rose-600 text-[11px] font-semibold cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
          {reviews.map((r) => (
            <div key={r.id} className="py-2 flex items-center justify-between gap-2">
              <span className="truncate font-medium">
                <strong>[Review]</strong> {r.courseCode}: {r.adviceText}
              </span>
              <button
                type="button"
                onClick={() => {
                  setReviews((prev) => prev.filter((x) => x.id !== r.id));
                  notify('Removed review', `Removed review on ${r.courseCode}`);
                }}
                className="text-rose-600 text-[11px] font-semibold cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
          {announcements.map((a) => (
            <div key={a.id} className="py-2 flex items-center justify-between gap-2">
              <span className="truncate font-medium">
                <strong>[Post]</strong> {a.title}
              </span>
              <button
                type="button"
                onClick={() => {
                  setAnnouncements((prev) => prev.filter((x) => x.id !== a.id));
                  notify('Removed post', `Removed announcement "${a.title}"`);
                }}
                className="text-rose-600 text-[11px] font-semibold cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

