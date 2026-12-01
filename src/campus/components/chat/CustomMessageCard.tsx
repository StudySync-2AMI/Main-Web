import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CustomMessagePayload } from '../../types/chat';
import { currentUser } from '../../data/mockData';
import { useTranslation } from '../../../shared/LanguageContext';
import {
  Users,
  Check,
  X,
  FileCheck2,
  Calendar,
  MapPin,
  Vote,
  AlertTriangle,
  Clock,
  ExternalLink,
  UserPlus,
} from 'lucide-react';

export type CustomMessageAction =
  | { type: 'respond_invite'; status: 'accepted' | 'declined' | 'cancelled' }
  | { type: 'respond_join_request'; status: 'accepted' | 'declined' | 'cancelled' }
  | { type: 'rsvp_session'; rsvp: 'going' | 'cant' }
  | { type: 'cast_binding_vote'; optionId: string }
  | { type: 'cancel_office_hours' };

interface CustomMessageCardProps {
  payload: CustomMessagePayload;
  isOwnMessage?: boolean;
  onAction: (action: CustomMessageAction) => void;
}

export const CustomMessageCard: React.FC<CustomMessageCardProps> = ({
  payload,
  isOwnMessage = false,
  onAction,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const navigate = useNavigate();

  if (payload.type === 'system_event') {
    return (
      <div className="flex justify-center my-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/70 text-slate-600 text-[11px] font-medium">
          {isAr && payload.textAr ? payload.textAr : payload.text}
        </span>
      </div>
    );
  }

  if (payload.type === 'team_invite') {
    const isPending = payload.status === 'pending';
    return (
      <div className="mt-2 p-3.5 rounded-xl bg-violet-50/70 border border-violet-200 space-y-2.5 text-slate-800 max-w-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-violet-800">
            <Users className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.team_invite')}</span>
          </span>
          <span className="text-[10px] font-mono font-bold bg-white text-violet-700 border border-violet-200 px-2 py-0.5 rounded">
            {payload.courseCode}
          </span>
        </div>

        <div>
          <p className="text-xs font-bold text-slate-900">{payload.teamName}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {payload.currentSize}/{payload.maxSize} {t('ui.campus_components_chat_CustomMessageCard.members')} •{' '}
            <span className="font-mono">{payload.inviteCode}</span>
          </p>
        </div>

        {isPending ? (
          isOwnMessage ? (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-[11px] font-semibold text-violet-800 inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.waiting_for_response')}</span>
              </span>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_invite', status: 'cancelled' })}
                className="h-7 px-2.5 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold cursor-pointer"
              >
                {t('ui.campus_components_chat_CustomMessageCard.cancel_invite')}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_invite', status: 'accepted' })}
                className="flex-1 h-8 px-3 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.accept_join')}</span>
              </button>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_invite', status: 'declined' })}
                className="h-8 px-3 rounded-lg bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold cursor-pointer"
              >
                {t('ui.campus_components_chat_CustomMessageCard.decline')}
              </button>
            </div>
          )
        ) : (
          <div
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 ${
              payload.status === 'accepted'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {payload.status === 'accepted' ? (
              <>
                <Check className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.joined_team')}</span>
              </>
            ) : payload.status === 'cancelled' ? (
              <>
                <X className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.invite_cancelled')}</span>
              </>
            ) : (
              <>
                <X className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.declined')}</span>
              </>
            )}
          </div>
        )}
      </div>
    );
  }

  if (payload.type === 'team_join_request') {
    const isPending = payload.status === 'pending';
    return (
      <div className="mt-2 p-3.5 rounded-xl bg-teal-50/70 border border-teal-200 space-y-2.5 text-slate-800 max-w-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-800">
            <UserPlus className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.team_join_request')}</span>
          </span>
          <span className="text-[10px] font-mono font-bold bg-white text-teal-700 border border-teal-200 px-2 py-0.5 rounded">
            {payload.courseCode}
          </span>
        </div>

        <div>
          <p className="text-xs font-bold text-slate-900">{payload.requesterName}</p>
          <p className="text-[11px] text-slate-600 mt-0.5 truncate">{payload.postTitle}</p>
        </div>

        {isPending ? (
          isOwnMessage ? (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-[11px] font-semibold text-teal-800 inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.pending_approval')}</span>
              </span>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_join_request', status: 'cancelled' })}
                className="h-7 px-2.5 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold cursor-pointer"
              >
                {t('ui.campus_components_chat_CustomMessageCard.withdraw')}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_join_request', status: 'accepted' })}
                className="flex-1 h-8 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.accept_into_team')}</span>
              </button>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_join_request', status: 'declined' })}
                className="h-8 px-3 rounded-lg bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold cursor-pointer"
              >
                {t('ui.campus_components_chat_CustomMessageCard.decline')}
              </button>
            </div>
          )
        ) : (
          <div
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 ${
              payload.status === 'accepted'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {payload.status === 'accepted' ? (
              <>
                <Check className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.accepted_into_team')}</span>
              </>
            ) : payload.status === 'cancelled' ? (
              <>
                <X className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.withdrawn')}</span>
              </>
            ) : (
              <>
                <X className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.declined')}</span>
              </>
            )}
          </div>
        )}
      </div>
    );
  }

  if (payload.type === 'assignment_ref') {
    return (
      <div className="mt-2 p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2 text-slate-800 max-w-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-800">
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>{payload.courseCode}</span>
          </span>
          <span className="text-[10px] font-semibold bg-white text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
            {payload.statusLabel}
          </span>
        </div>

        <div>
          <p className="text-xs font-bold text-slate-900">{payload.title}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {t('ui.campus_components_chat_CustomMessageCard.due')} {payload.dueDate}
            {payload.submittedBy ? ` • ${payload.submittedBy}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/student/campus/assignments')}
          className="h-8 px-3 rounded-lg bg-white hover:bg-blue-100 text-blue-800 border border-blue-200 text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>{t('ui.campus_components_chat_CustomMessageCard.open_assignment')}</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    );
  }

  if (payload.type === 'session_rsvp') {
    return (
      <div className="mt-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-slate-800 max-w-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-800">
            <Calendar className="w-3.5 h-3.5 text-teal-600" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.team_meetup')}</span>
          </span>
          <span className="text-[10px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full">
            {payload.goingNames.length} {t('ui.campus_components_chat_CustomMessageCard.going')}
          </span>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-900">{payload.title}</p>
          <p className="text-[11px] text-slate-600 flex items-center gap-1">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>{payload.dateTime}</span>
          </p>
          <p className="text-[11px] text-slate-600 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-slate-400" />
            <span>{payload.location}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAction({ type: 'rsvp_session', rsvp: 'going' })}
            className={`flex-1 h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
              payload.myRsvp === 'going'
                ? 'bg-teal-600 text-white'
                : 'bg-white hover:bg-teal-50 text-slate-700 border border-slate-200'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.going_2')}</span>
          </button>
          <button
            type="button"
            onClick={() => onAction({ type: 'rsvp_session', rsvp: 'cant' })}
            className={`flex-1 h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
              payload.myRsvp === 'cant'
                ? 'bg-slate-800 text-white'
                : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            <X className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.can_t_make_it')}</span>
          </button>
        </div>
      </div>
    );
  }

  if (payload.type === 'binding_vote') {
    const allVoterIds = new Set(payload.options.flatMap((o) => o.voterIds));
    const totalVotes = allVoterIds.size;
    const missingVoters = payload.requiredVoters.filter((v) => !allVoterIds.has(v.id));

    return (
      <div className="mt-2 p-3.5 rounded-xl bg-amber-50/60 border border-amber-200 space-y-2.5 text-slate-800">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-900">
            <Vote className="w-3.5 h-3.5 text-amber-700" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.mandatory_team_vote')}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-white text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full">
            <AlertTriangle className="w-3 h-3" />
            <span>
              {t('ui.campus_components_chat_CustomMessageCard.non_voters_neglected_after', { v0: payload.deadline })}
            </span>
          </span>
        </div>

        <p className="text-xs font-bold text-slate-900">{payload.question}</p>

        <div className="space-y-1.5">
          {payload.options.map((opt) => {
            const pct = totalVotes > 0 ? Math.round((opt.voterIds.length / totalVotes) * 100) : 0;
            const votedThis = opt.voterIds.includes(currentUser.id);
            return (
              <button
                key={opt.id}
                type="button"
                disabled={payload.isClosed}
                onClick={() => onAction({ type: 'cast_binding_vote', optionId: opt.id })}
                className={`w-full text-left rtl:text-right p-2 rounded-lg border relative overflow-hidden transition-colors cursor-pointer ${
                  votedThis
                    ? 'border-amber-500 bg-white font-bold text-amber-950'
                    : 'border-amber-200/80 bg-white/80 hover:bg-white text-slate-700'
                }`}
              >
                <div
                  className={`absolute inset-0 opacity-15 ${
                    votedThis ? 'bg-amber-500' : 'bg-slate-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
                <div className="relative z-10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                        votedThis
                          ? 'bg-amber-600 border-amber-600 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {votedThis && <Check className="w-2.5 h-2.5" />}
                    </span>
                    <span>{opt.text}</span>
                  </div>
                  <span className="font-mono text-[11px] font-bold">
                    {opt.voterIds.length} ({pct}%)
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="text-[11px] text-slate-600 flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <span>
            {t('ui.campus_components_chat_CustomMessageCard.voted', { v0: totalVotes, v1: payload.requiredVoters.length })}
          </span>
          {missingVoters.length > 0 ? (
            <span className="text-amber-800 font-medium">
              {t('ui.campus_components_chat_CustomMessageCard.missing')}{' '}
              {missingVoters.map((m) => m.name).join(', ')}
            </span>
          ) : (
            <span className="text-emerald-700 font-semibold">
              {t('ui.campus_components_chat_CustomMessageCard.all_members_voted')}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (payload.type === 'office_hours_booked') {
    const isConfirmed = payload.status === 'confirmed';
    return (
      <div
        className={`mt-2 p-3.5 rounded-xl border space-y-2 max-w-sm ${
          isConfirmed
            ? 'bg-emerald-50/70 border-emerald-200 text-slate-800'
            : 'bg-slate-100 border-slate-200 text-slate-500'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-900">
            <Calendar className="w-3.5 h-3.5 text-emerald-700" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.office_hours_slot_booked')}</span>
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              isConfirmed
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {isConfirmed
              ? t('ui.campus_components_chat_CustomMessageCard.confirmed')
              : t('ui.campus_components_chat_CustomMessageCard.cancelled')}
          </span>
        </div>

        <div className="space-y-0.5">
          <p className="text-xs font-bold text-slate-900">
            {payload.staffName}
            {payload.courseCode ? ` · ${payload.courseCode}` : ''}
          </p>
          <p className="text-[11px] text-slate-600">
            {payload.dayTime} • {payload.location}
          </p>
          <p className="text-[11px] text-slate-500">{payload.topic}</p>
        </div>

        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => navigate('/student/campus/office-hours')}
            className="h-8 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{t('ui.campus_components_chat_CustomMessageCard.office_hours')}</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          {isConfirmed && (
            <button
              type="button"
              onClick={() => onAction({ type: 'cancel_office_hours' })}
              className="h-8 px-3 rounded-lg bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold cursor-pointer"
            >
              {t('ui.campus_components_chat_CustomMessageCard.cancel_slot')}
            </button>
          )}
        </div>
      </div>
    );
  }

  return null;
};

