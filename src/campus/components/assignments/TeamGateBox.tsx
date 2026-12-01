import { useSharedLanguage } from '../../../shared/LanguageContext';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseTeam } from '../../../shared/types/core';
import { allUsersList, currentUser } from '../../data/mockData';
import { Copy, Link2, Lock, MessageSquare, UserPlus, Users } from 'lucide-react';

interface TeamGateBoxProps {
  courseCode: string;
  minTeamSize?: number;
  maxTeamSize?: number;
  activeTeam?: CourseTeam;
  isAr: boolean;
  onCreateTeam: (courseCode: string) => void;
  onJoinTeam: (courseCode: string, rawCode: string) => void;
  onCopyInvite: (inviteCode: string) => void;
  onNotify: (msg: string) => void;
}

export const TeamGateBox: React.FC<TeamGateBoxProps> = ({
  courseCode,
  minTeamSize = 2,
  maxTeamSize = 4,
  activeTeam,
  isAr,
  onCreateTeam,
  onJoinTeam,
  onCopyInvite,
  onNotify,
}) => {
  const { t } = useSharedLanguage();
  const navigate = useNavigate();
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [showInviteList, setShowInviteList] = useState(false);
  const [invitedIds, setInvitedIds] = useState<string[]>([]);

  if (activeTeam) {
    return (
      <div className="p-4 rounded-xl bg-violet-50/70 border border-violet-200 space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-violet-700" />
            <span className="text-xs font-bold text-violet-950">{activeTeam.name}</span>
            <button
              type="button"
              onClick={() => onCopyInvite(activeTeam.inviteCode)}
              title={t('ui.campus_components_assignments_TeamGateBox.copy_invite_link')}
              className="inline-flex items-center gap-1 text-[11px] font-mono bg-white hover:bg-violet-100 text-violet-700 border border-violet-200 px-2 py-0.5 rounded-md cursor-pointer"
            >
              <span>{activeTeam.inviteCode}</span>
              <Copy className="w-3 h-3" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-violet-700">
              {activeTeam.isLocked && <Lock className="w-3 h-3" />}
              {activeTeam.isLocked
                ? t('ui.campus_components_assignments_TeamGateBox.locked_by_ta')
                : t('ui.campus_components_assignments_TeamGateBox.open_to_invite')}
            </span>
            <button
              type="button"
              onClick={() =>
                navigate(
                  activeTeam.courseCode === 'SE301'
                    ? '/student/campus/chat?channel=ch-team-se301-4'
                    : '/student/campus/chat'
                )
              }
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-violet-100 text-violet-800 border border-violet-200 text-[11px] font-semibold cursor-pointer"
            >
              <MessageSquare className="w-3 h-3" />
              <span>{t('ui.campus_components_assignments_TeamGateBox.team_chat')}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {activeTeam.members.map((m, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium bg-white text-slate-700 border border-violet-100 px-2 py-0.5 rounded-md"
            >
              {m}
            </span>
          ))}
        </div>

        <p className="text-[11px] text-violet-800/90">
          {t('ui.campus_components_assignments_TeamGateBox.any_member_can_submit_the_submis')}
        </p>

        {!activeTeam.isLocked && (
          <div className="pt-2 border-t border-violet-200/70 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowInviteList((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-violet-100 text-violet-800 border border-violet-200 text-[11px] font-semibold cursor-pointer"
              >
                <UserPlus className="w-3 h-3" />
                <span>{t('ui.campus_components_assignments_TeamGateBox.invite_classmates')}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate(`/student/campus/teammates?new=1&course=${courseCode}`)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-violet-100 text-violet-800 border border-violet-200 text-[11px] font-semibold cursor-pointer"
              >
                <Users className="w-3 h-3" />
                <span>{t('ui.campus_components_assignments_TeamGateBox.find_teammates')}</span>
              </button>
            </div>

            {showInviteList && (
              <div className="bg-white border border-violet-100 rounded-lg divide-y divide-slate-100 overflow-hidden">
                {allUsersList
                  .filter(
                    (u) =>
                      u.id !== currentUser.id &&
                      u.role === 'student' &&
                      !activeTeam.members.some((m) =>
                        m.toLowerCase().includes(u.name.toLowerCase())
                      )
                  )
                  .slice(0, 4)
                  .map((u) => {
                    const isInvited = invitedIds.includes(u.id);
                    return (
                      <div
                        key={u.id}
                        className="px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={u.avatar}
                            alt={u.name}
                            className="w-5 h-5 rounded-full object-cover shrink-0"
                          />
                          <span className="font-medium text-slate-800 truncate">
                            {isAr && u.nameAr ? u.nameAr : u.name}
                          </span>
                        </div>
                        <button
                          type="button"
                          disabled={isInvited}
                          onClick={() => {
                            setInvitedIds((prev) => [...prev, u.id]);
                            onNotify(
                              t('ui.campus_components_assignments_TeamGateBox.invite_sent_to', { v0: u.name, v1: u.nameAr || u.name })
                            );
                          }}
                          className={`px-2 py-0.5 rounded-md text-[11px] font-semibold shrink-0 ${
                            isInvited
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-violet-600 hover:bg-violet-700 text-white cursor-pointer'
                          }`}
                        >
                          {isInvited ? (t('ui.campus_components_assignments_TeamGateBox.invited')) : t('ui.campus_components_assignments_TeamGateBox.invite')}
                        </button>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-amber-700" />
            <span>
              {t('ui.campus_components_assignments_TeamGateBox.team_required_for_before_submitt', { v0: courseCode })}
            </span>
          </p>
          <p className="text-[11px] text-amber-800 mt-0.5">
            {t('ui.campus_components_assignments_TeamGateBox.required_team_size_students', { v0: minTeamSize, v1: maxTeamSize })}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate(`/student/campus/teammates?new=1&course=${courseCode}`)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-semibold cursor-pointer shrink-0"
        >
          <UserPlus className="w-3 h-3" />
          <span>{t('ui.campus_components_assignments_TeamGateBox.find_teammates')}</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <button
          type="button"
          onClick={() => onCreateTeam(courseCode)}
          className="h-9 px-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold cursor-pointer shrink-0 inline-flex items-center justify-center gap-1.5"
        >
          <Link2 className="w-3.5 h-3.5" />
          <span>{t('ui.campus_components_assignments_TeamGateBox.create_team_copy_link')}</span>
        </button>

        <div className="flex flex-1 gap-1.5">
          <input
            type="text"
            value={joinCodeInput}
            onChange={(e) => setJoinCodeInput(e.target.value)}
            placeholder={t('ui.campus_components_assignments_TeamGateBox.enter_invite_code_or_link')}
            className="flex-1 min-w-0 h-9 px-2.5 bg-white border border-amber-200 rounded-lg text-xs font-mono focus:outline-none focus:border-amber-500"
          />
          <button
            type="button"
            onClick={() => {
              onJoinTeam(courseCode, joinCodeInput);
              setJoinCodeInput('');
            }}
            className="h-9 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer shrink-0"
          >
            {t('ui.campus_components_assignments_TeamGateBox.join')}
          </button>
        </div>
      </div>
    </div>
  );
};

