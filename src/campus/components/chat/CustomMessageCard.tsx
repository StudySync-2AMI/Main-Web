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
  insideSentBubble?: boolean;
  onAction: (action: CustomMessageAction) => void;
}

export const CustomMessageCard: React.FC<CustomMessageCardProps> = ({
  payload,
  isOwnMessage = false,
  insideSentBubble = false,
  onAction,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const navigate = useNavigate();

  const cardShell = insideSentBubble
    ? 'mt-2 p-3.5 rounded-xl bg-[#162C49] dark:bg-[#19263A] border border-[#FAF6EE]/20 space-y-2.5 text-[#FAF6EE] max-w-sm'
    : 'mt-2 p-3.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-soft)] space-y-2.5 text-[var(--ink-primary)] max-w-sm';

  const titleClass = insideSentBubble ? 'text-xs font-bold text-[#FAF6EE]' : 'text-xs font-bold text-[var(--ink-primary)]';
  const subTextClass = insideSentBubble ? 'text-[11px] text-[#C2C9D6]' : 'text-[11px] text-[var(--ink-secondary)]';
  const mutedTextClass = insideSentBubble ? 'text-[11px] text-[#C2C9D6]' : 'text-[11px] text-[var(--ink-muted)]';
  const codeBadgeClass = insideSentBubble
    ? 'text-[10px] font-mono font-bold bg-[#FAF6EE]/10 text-[#FAF6EE] border border-[#FAF6EE]/20 px-2 py-0.5 rounded'
    : 'text-[10px] font-mono font-bold bg-[var(--surface-card)] text-[var(--ink-secondary)] border border-[var(--border-soft)] px-2 py-0.5 rounded';
  const secondaryBtnClass = insideSentBubble
    ? 'h-8 px-3 rounded-lg bg-[#FAF6EE]/10 hover:bg-[#FAF6EE]/20 text-[#FAF6EE] border border-[#FAF6EE]/20 text-xs font-semibold cursor-pointer transition-colors'
    : 'h-8 px-3 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--surface-elevated)] text-[var(--ink-secondary)] border border-[var(--border-soft)] text-xs font-semibold cursor-pointer transition-colors';
  const dangerGhostBtnClass = insideSentBubble
    ? 'h-7 px-2.5 rounded-lg bg-[#FAF6EE]/10 hover:bg-[#9E2A2B]/40 text-[#FFD6D6] border border-[#FAF6EE]/20 text-[11px] font-semibold cursor-pointer transition-colors'
    : 'h-7 px-2.5 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--accent-crimson)]/10 text-[var(--accent-crimson)] border border-[var(--accent-crimson)]/30 text-[11px] font-semibold cursor-pointer transition-colors';

  if (payload.type === 'system_event') {
    return (
      <div className="flex justify-center my-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-subtle)] border border-[var(--border-soft)] text-[var(--ink-muted)] text-[11px] font-medium">
          {isAr && payload.textAr ? payload.textAr : payload.text}
        </span>
      </div>
    );
  }

  if (payload.type === 'team_invite') {
    const isPending = payload.status === 'pending';
    return (
      <div className={cardShell}>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
              insideSentBubble ? 'text-[#C2C9D6]' : 'text-[#1E3A5F] dark:text-[#8FB0D9]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.team_invite')}</span>
          </span>
          <span className={codeBadgeClass}>{payload.courseCode}</span>
        </div>

        <div>
          <p className={titleClass}>{payload.teamName}</p>
          <p className={`${mutedTextClass} mt-0.5`}>
            {payload.currentSize}/{payload.maxSize} {t('ui.campus_components_chat_CustomMessageCard.members')} •{' '}
            <span className="font-mono">{payload.inviteCode}</span>
          </p>
        </div>

        {isPending ? (
          isOwnMessage ? (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span
                className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
                  insideSentBubble ? 'text-[#C2C9D6]' : 'text-[#1E3A5F] dark:text-[#8FB0D9]'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.waiting_for_response')}</span>
              </span>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_invite', status: 'cancelled' })}
                className={dangerGhostBtnClass}
              >
                {t('ui.campus_components_chat_CustomMessageCard.cancel_invite')}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_invite', status: 'accepted' })}
                className="flex-1 h-8 px-3 rounded-lg bg-[#265935] hover:bg-[#1E472A] dark:bg-[#2E6B40] dark:hover:bg-[#377D4C] text-[#FAF6EE] text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.accept_join')}</span>
              </button>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_invite', status: 'declined' })}
                className={secondaryBtnClass}
              >
                {t('ui.campus_components_chat_CustomMessageCard.decline')}
              </button>
            </div>
          )
        ) : (
          <div
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 ${
              payload.status === 'accepted'
                ? insideSentBubble
                  ? 'bg-[#2E6B40]/50 text-[#D4F0DA] border border-[#7BB882]/30'
                  : 'bg-[#265935]/12 text-[#265935] dark:bg-[#7BB882]/15 dark:text-[#7BB882]'
                : insideSentBubble
                  ? 'bg-[#FAF6EE]/10 text-[#C2C9D6]'
                  : 'bg-[var(--surface-card)] text-[var(--ink-muted)] border border-[var(--border-soft)]'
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
      <div className={cardShell}>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
              insideSentBubble ? 'text-[#9EE0A8]' : 'text-[#265935] dark:text-[#7BB882]'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.team_join_request')}</span>
          </span>
          <span className={codeBadgeClass}>{payload.courseCode}</span>
        </div>

        <div>
          <p className={titleClass}>{payload.requesterName}</p>
          <p className={`${subTextClass} mt-0.5 truncate`}>{payload.postTitle}</p>
        </div>

        {isPending ? (
          isOwnMessage ? (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span
                className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
                  insideSentBubble ? 'text-[#9EE0A8]' : 'text-[#265935] dark:text-[#7BB882]'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.pending_approval')}</span>
              </span>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_join_request', status: 'cancelled' })}
                className={dangerGhostBtnClass}
              >
                {t('ui.campus_components_chat_CustomMessageCard.withdraw')}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_join_request', status: 'accepted' })}
                className="flex-1 h-8 px-3 rounded-lg bg-[#265935] hover:bg-[#1E472A] dark:bg-[#2E6B40] dark:hover:bg-[#377D4C] text-[#FAF6EE] text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_chat_CustomMessageCard.accept_into_team')}</span>
              </button>
              <button
                type="button"
                onClick={() => onAction({ type: 'respond_join_request', status: 'declined' })}
                className={secondaryBtnClass}
              >
                {t('ui.campus_components_chat_CustomMessageCard.decline')}
              </button>
            </div>
          )
        ) : (
          <div
            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 ${
              payload.status === 'accepted'
                ? insideSentBubble
                  ? 'bg-[#2E6B40]/50 text-[#D4F0DA] border border-[#7BB882]/30'
                  : 'bg-[#265935]/12 text-[#265935] dark:bg-[#7BB882]/15 dark:text-[#7BB882]'
                : insideSentBubble
                  ? 'bg-[#FAF6EE]/10 text-[#C2C9D6]'
                  : 'bg-[var(--surface-card)] text-[var(--ink-muted)] border border-[var(--border-soft)]'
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
      <div className={cardShell}>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
              insideSentBubble ? 'text-[#C2C9D6]' : 'text-[#1E3A5F] dark:text-[#8FB0D9]'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>{payload.courseCode}</span>
          </span>
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
              insideSentBubble
                ? 'bg-[#FAF6EE]/10 text-[#FAF6EE] border-[#FAF6EE]/20'
                : 'bg-[var(--surface-card)] text-[#1E3A5F] dark:text-[#8FB0D9] border-[var(--border-soft)]'
            }`}
          >
            {payload.statusLabel}
          </span>
        </div>

        <div>
          <p className={titleClass}>{payload.title}</p>
          <p className={`${mutedTextClass} mt-0.5`}>
            {t('ui.campus_components_chat_CustomMessageCard.due')} {payload.dueDate}
            {payload.submittedBy ? ` • ${payload.submittedBy}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/student/campus/assignments')}
          className={`h-8 px-3 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer border transition-colors ${
            insideSentBubble
              ? 'bg-[#FAF6EE]/10 hover:bg-[#FAF6EE]/20 text-[#FAF6EE] border-[#FAF6EE]/20'
              : 'bg-[var(--surface-card)] hover:bg-[var(--surface-elevated)] text-[#1E3A5F] dark:text-[#8FB0D9] border-[var(--border-soft)]'
          }`}
        >
          <span>{t('ui.campus_components_chat_CustomMessageCard.open_assignment')}</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    );
  }

  if (payload.type === 'session_rsvp') {
    return (
      <div className={cardShell}>
        <div className="flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${titleClass}`}>
            <Calendar className={`w-3.5 h-3.5 ${insideSentBubble ? 'text-[#9EE0A8]' : 'text-[#265935] dark:text-[#7BB882]'}`} />
            <span>{t('ui.campus_components_chat_CustomMessageCard.team_meetup')}</span>
          </span>
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
              insideSentBubble
                ? 'bg-[#2E6B40]/40 text-[#D4F0DA] border-[#7BB882]/30'
                : 'bg-[#265935]/10 text-[#265935] dark:bg-[#7BB882]/15 dark:text-[#7BB882] border-[#265935]/20 dark:border-[#7BB882]/30'
            }`}
          >
            {payload.goingNames.length} {t('ui.campus_components_chat_CustomMessageCard.going')}
          </span>
        </div>

        <div className="space-y-1">
          <p className={titleClass}>{payload.title}</p>
          <p className={`${subTextClass} flex items-center gap-1`}>
            <Clock className={`w-3 h-3 ${insideSentBubble ? 'text-[#C2C9D6]' : 'text-[var(--ink-muted)]'}`} />
            <span>{payload.dateTime}</span>
          </p>
          <p className={`${subTextClass} flex items-center gap-1`}>
            <MapPin className={`w-3 h-3 ${insideSentBubble ? 'text-[#C2C9D6]' : 'text-[var(--ink-muted)]'}`} />
            <span>{payload.location}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onAction({ type: 'rsvp_session', rsvp: 'going' })}
            className={`flex-1 h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
              payload.myRsvp === 'going'
                ? 'bg-[#265935] dark:bg-[#2E6B40] text-[#FAF6EE]'
                : secondaryBtnClass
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
                ? 'bg-[var(--ink-primary)] text-[var(--surface-card)]'
                : secondaryBtnClass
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
      <div className={cardShell}>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
              insideSentBubble ? 'text-[#F3D08A]' : 'text-[#9A6315] dark:text-[#E0A952]'
            }`}
          >
            <Vote className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.mandatory_team_vote')}</span>
          </span>
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
              insideSentBubble
                ? 'bg-[#FAF6EE]/10 text-[#F3D08A] border-[#FAF6EE]/20'
                : 'bg-[var(--surface-card)] text-[#9A6315] dark:text-[#E0A952] border-[#B47B2B]/30'
            }`}
          >
            <AlertTriangle className="w-3 h-3" />
            <span>
              {t('ui.campus_components_chat_CustomMessageCard.non_voters_neglected_after', { v0: payload.deadline })}
            </span>
          </span>
        </div>

        <p className={titleClass}>{payload.question}</p>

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
                    ? insideSentBubble
                      ? 'border-[#E0A952] bg-[#FAF6EE]/15 font-bold text-[#FAF6EE]'
                      : 'border-[#B47B2B] bg-[var(--surface-card)] font-bold text-[var(--ink-primary)]'
                    : insideSentBubble
                      ? 'border-[#FAF6EE]/15 bg-[#FAF6EE]/5 hover:bg-[#FAF6EE]/10 text-[#E5E9F0]'
                      : 'border-[var(--border-soft)] bg-[var(--surface-card)]/80 hover:bg-[var(--surface-card)] text-[var(--ink-secondary)]'
                }`}
              >
                <div
                  className={`absolute inset-0 opacity-15 ${
                    votedThis ? 'bg-[#B47B2B]' : insideSentBubble ? 'bg-[#FAF6EE]' : 'bg-[var(--ink-muted)]'
                  }`}
                  style={{ width: `${pct}%` }}
                />
                <div className="relative z-10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                        votedThis
                          ? 'bg-[#B47B2B] border-[#B47B2B] text-[#FAF6EE]'
                          : insideSentBubble
                            ? 'border-white/30'
                            : 'border-[var(--border-paper)]'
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

        <div className={`${subTextClass} flex flex-wrap items-center justify-between gap-2 pt-0.5`}>
          <span>
            {t('ui.campus_components_chat_CustomMessageCard.voted', { v0: totalVotes, v1: payload.requiredVoters.length })}
          </span>
          {missingVoters.length > 0 ? (
            <span className={`font-medium ${insideSentBubble ? 'text-[#F3D08A]' : 'text-[#9A6315] dark:text-[#E0A952]'}`}>
              {t('ui.campus_components_chat_CustomMessageCard.missing')}{' '}
              {missingVoters.map((m) => m.name).join(', ')}
            </span>
          ) : (
            <span className={`font-semibold ${insideSentBubble ? 'text-[#9EE0A8]' : 'text-[#265935] dark:text-[#7BB882]'}`}>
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
        className={
          isConfirmed
            ? cardShell
            : insideSentBubble
              ? 'mt-2 p-3.5 rounded-xl bg-[#162C49]/70 dark:bg-[#19263A]/70 border border-[#FAF6EE]/15 space-y-2 text-[#C2C9D6] max-w-sm'
              : 'mt-2 p-3.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-soft)] space-y-2 text-[var(--ink-muted)] max-w-sm'
        }
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
              insideSentBubble ? 'text-[#9EE0A8]' : 'text-[#265935] dark:text-[#7BB882]'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_CustomMessageCard.office_hours_slot_booked')}</span>
          </span>
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              isConfirmed
                ? insideSentBubble
                  ? 'bg-[#2E6B40]/50 text-[#D4F0DA]'
                  : 'bg-[#265935]/12 text-[#265935] dark:bg-[#7BB882]/15 dark:text-[#7BB882]'
                : insideSentBubble
                  ? 'bg-[#FAF6EE]/10 text-[#C2C9D6]'
                  : 'bg-[var(--surface-card)] text-[var(--ink-muted)] border border-[var(--border-soft)]'
            }`}
          >
            {isConfirmed
              ? t('ui.campus_components_chat_CustomMessageCard.confirmed')
              : t('ui.campus_components_chat_CustomMessageCard.cancelled')}
          </span>
        </div>

        <div className="space-y-0.5">
          <p className={titleClass}>
            {payload.staffName}
            {payload.courseCode ? ` · ${payload.courseCode}` : ''}
          </p>
          <p className={subTextClass}>
            {payload.dayTime} • {payload.location}
          </p>
          <p className={mutedTextClass}>{payload.topic}</p>
        </div>

        <div className="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => navigate('/student/campus/office-hours')}
            className={`h-8 px-3 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer border transition-colors ${
              insideSentBubble
                ? 'bg-[#FAF6EE]/10 hover:bg-[#FAF6EE]/20 text-[#FAF6EE] border-[#FAF6EE]/20'
                : 'bg-[var(--surface-card)] hover:bg-[var(--surface-elevated)] text-[var(--ink-secondary)] border-[var(--border-soft)]'
            }`}
          >
            <span>{t('ui.campus_components_chat_CustomMessageCard.office_hours')}</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          {isConfirmed && (
            <button
              type="button"
              onClick={() => onAction({ type: 'cancel_office_hours' })}
              className={dangerGhostBtnClass}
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

