import React, { useState } from 'react';
import { currentUser as defaultUser, allUsersList } from '../data/mockData';
import { User } from '../types/chat';
import { UserProfileModal } from '../components/profile/UserProfileModal';
import { 
  User as UserIcon, 
  Edit3, 
  Save, 
  Sparkles, 
  Globe, 
  Code2, 
  Mail, 
  Flame, 
  BookOpen, 
  Users, 
  Check, 
  Search,
  ArrowUpRight
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<User>(defaultUser);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedUserForModal, setSelectedUserForModal] = useState<User | null>(null);
  const [searchDirectory, setSearchDirectory] = useState('');

  // Editable form fields
  const [name, setName] = useState(user.name);
  const [statusMessage, setStatusMessage] = useState(user.statusMessage || '');
  const [bio, setBio] = useState(user.bio || '');
  const [skillsStr, setSkillsStr] = useState(user.skills?.join(', ') || '');
  const [interestsStr, setInterestsStr] = useState(user.interests?.join(', ') || '');
  const [github, setGithub] = useState(user.github || '');
  const [linkedin, setLinkedin] = useState(user.linkedin || '');
  const [leetcode, setLeetcode] = useState(user.leetcode || '');
  const [status, setStatus] = useState(user.status);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: User = {
      ...user,
      name,
      statusMessage,
      bio,
      skills: skillsStr.split(',').map((s) => s.trim()).filter(Boolean),
      interests: interestsStr.split(',').map((s) => s.trim()).filter(Boolean),
      github,
      linkedin,
      leetcode,
      status,
    };
    setUser(updated);
    setIsEditing(false);
  };

  const filteredDirectory = allUsersList.filter(
    (u) =>
      u.name.toLowerCase().includes(searchDirectory.toLowerCase()) ||
      u.faculty.toLowerCase().includes(searchDirectory.toLowerCase()) ||
      (u.skills && u.skills.some((s) => s.toLowerCase().includes(searchDirectory.toLowerCase())))
  );

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-slate-50">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
            Social Student Identity
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-1">My Campus Profile & Peer Directory</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Personalize how classmates, study squads, and teaching assistants see you on Campus Hub.
          </p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm self-start md:self-auto cursor-pointer ${
            isEditing
              ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
              : 'bg-teal-600 hover:bg-teal-700 text-white'
          }`}
        >
          {isEditing ? <Check className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
          <span>{isEditing ? 'Cancel Editing' : 'Edit My Profile'}</span>
        </button>
      </div>

      {/* Main Profile Showcase Card */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        {/* Cover Image */}
        <div className="h-44 w-full relative bg-gradient-to-r from-teal-700 via-emerald-600 to-slate-900">
          {user.coverImage && (
            <img
              src={user.coverImage}
              alt="Cover"
              className="w-full h-full object-cover opacity-75"
            />
          )}
        </div>

        <div className="p-6 md:p-8 relative">
          {/* Avatar and basic info */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-20 md:-mt-24 mb-6">
            <div className="flex items-end gap-4">
              <div className="relative">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-28 h-28 md:w-32 md:h-32 rounded-3xl object-cover ring-4 ring-white shadow-xl bg-slate-100"
                />
                <span
                  className={`absolute bottom-1 right-1 w-5 h-5 rounded-full ring-4 ring-white ${
                    user.status === 'online'
                      ? 'bg-emerald-500'
                      : user.status === 'busy'
                      ? 'bg-rose-500'
                      : 'bg-slate-400'
                  }`}
                />
              </div>

              <div className="pb-1">
                <h3 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                  <span>{user.name}</span>
                  {user.nameAr && (
                    <span className="text-sm font-semibold text-slate-400">({user.nameAr})</span>
                  )}
                </h3>
                <p className="text-xs font-semibold text-teal-700 mt-0.5">
                  {user.department} • Level {user.level}
                </p>
                <p className="text-xs text-slate-400">{user.faculty}</p>
              </div>
            </div>

            {/* Quick Campus Stats */}
            <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center text-xs">
              <div>
                <span className="block font-black text-slate-900 text-base">
                  {user.materialsSharedCount || 12}
                </span>
                <span className="text-[11px] text-slate-500">Materials Shared</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <span className="block font-black text-teal-600 text-base">
                  {user.studyGroupsCount || 4}
                </span>
                <span className="text-[11px] text-slate-500">Study Squads</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <span className="block font-black text-rose-600 text-base flex items-center justify-center gap-1">
                  <Flame className="w-4 h-4 fill-rose-500" /> 5d
                </span>
                <span className="text-[11px] text-slate-500">Study Streak</span>
              </div>
            </div>
          </div>

          {!isEditing ? (
            /* View Mode */
            <div className="space-y-6">
              {/* Status Message */}
              {user.statusMessage && (
                <div className="p-3 bg-teal-50/60 border border-teal-200/80 rounded-2xl text-xs text-teal-900 flex items-center gap-2">
                  <span className="text-base">💬</span>
                  <span className="font-semibold italic">{user.statusMessage}</span>
                </div>
              )}

              {/* Bio */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  About Me
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed max-w-3xl">{user.bio}</p>
              </div>

              {/* Badges */}
              {user.badges && user.badges.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Achievements & Badges
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {user.badges.map((b) => (
                      <div
                        key={b.id}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border ${b.color}`}
                      >
                        <span className="text-base">{b.icon}</span>
                        <div>
                          <p className="leading-tight">{b.name}</p>
                          <p className="text-[10px] opacity-75 font-normal">{b.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills & Interests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Skills & Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {user.skills?.map((s, i) => (
                      <span
                        key={i}
                        className="bg-slate-100 text-slate-800 text-xs font-semibold px-3 py-1 rounded-xl border border-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Academic & Study Interests
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {user.interests?.map((item, i) => (
                      <span
                        key={i}
                        className="bg-teal-50 text-teal-800 text-xs font-semibold px-3 py-1 rounded-xl border border-teal-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Connected Profiles */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-semibold">
                {user.github && (
                  <a
                    href={user.github}
                    
                    className="flex items-center gap-1.5 text-slate-700 hover:text-slate-950 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {user.linkedin && (
                  <a
                    href={user.linkedin}
                    
                    className="flex items-center gap-1.5 text-blue-700 hover:text-blue-900 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200"
                  >
                    <Globe className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {user.leetcode && (
                  <a
                    href={user.leetcode}
                    
                    className="flex items-center gap-1.5 text-amber-700 hover:text-amber-900 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>LeetCode</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            /* Edit Form Mode */
            <form onSubmit={handleSaveProfile} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Display Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Online Presence Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 bg-white"
                  >
                    <option value="online">🟢 Online (Ready to study)</option>
                    <option value="busy">🔴 Busy (In lecture / coding)</option>
                    <option value="offline">⚪ Invisible / Offline</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Custom Status Message (shown in chat lists)
                </label>
                <input
                  type="text"
                  value={statusMessage}
                  onChange={(e) => setStatusMessage(e.target.value)}
                  placeholder="e.g. Grinding dynamic programming for midterm 🧠☕"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bio / About</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={skillsStr}
                    onChange={(e) => setSkillsStr(e.target.value)}
                    placeholder="C++, Python, React, Docker"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Interests (comma separated)
                  </label>
                  <input
                    type="text"
                    value={interestsStr}
                    onChange={(e) => setInterestsStr(e.target.value)}
                    placeholder="Algorithms, System Design, AI"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">GitHub URL</label>
                  <input
                    type="url"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">LinkedIn URL</label>
                  <input
                    type="url"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">LeetCode URL</label>
                  <input
                    type="url"
                    value={leetcode}
                    onChange={(e) => setLeetcode(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Campus Students & Directory */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-black text-slate-900">
              Campus Members & Classmates Directory
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Click on any classmate, doctor, or teaching assistant to view their full profile, skills, and office hours.
            </p>
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchDirectory}
              onChange={(e) => setSearchDirectory(e.target.value)}
              placeholder="Search classmates or doctors..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDirectory.map((person) => {
            const isDoc = person.role === 'doctor';
            const isT = person.role === 'ta';

            return (
              <div
                key={person.id}
                onClick={() => setSelectedUserForModal(person)}
                className="p-4 bg-slate-50 hover:bg-teal-50/40 border border-slate-200 hover:border-teal-300 rounded-2xl cursor-pointer transition-all flex items-start gap-3.5 group shadow-xs hover:shadow-md"
              >
                <div className="relative">
                  <img
                    src={person.avatar}
                    alt={person.name}
                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-slate-200 group-hover:ring-teal-400 transition-all"
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ring-2 ring-white ${
                      person.status === 'online'
                        ? 'bg-emerald-500'
                        : person.status === 'busy'
                        ? 'bg-rose-500'
                        : 'bg-slate-400'
                    }`}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-teal-700 transition-colors truncate">
                      {person.name}
                    </h4>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${
                        isDoc
                          ? 'bg-purple-100 text-purple-800'
                          : isT
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {isDoc ? 'Doctor' : isT ? 'TA' : 'Student'}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {person.department || person.faculty}
                  </p>

                  {person.statusMessage ? (
                    <p className="text-[10px] text-slate-600 italic truncate mt-1">
                      "{person.statusMessage}"
                    </p>
                  ) : person.bio ? (
                    <p className="text-[10px] text-slate-400 truncate mt-1">{person.bio}</p>
                  ) : null}

                  <div className="mt-2.5 flex items-center justify-between text-[10px] font-semibold text-teal-600 group-hover:underline">
                    <span>View Profile</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* User Profile Modal */}
      <UserProfileModal
        user={selectedUserForModal}
        onClose={() => setSelectedUserForModal(null)}
      />
    </div>
  );
};
