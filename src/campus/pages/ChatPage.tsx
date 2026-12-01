import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { initialChannels, initialMessages, allUsersList, currentUser } from '../data/mockData';
import { mockDirectMessages } from '../data/campusExtendedData';
import { Channel, Message, User, Poll, ThreadReply, CustomMessagePayload } from '../types/chat';
import { DirectMessage } from '../types/campusLife';
import { ChannelList } from '../components/chat/ChannelList';
import { ChatArea } from '../components/chat/ChatArea';
import { DirectMessageChatArea } from '../components/chat/DirectMessageChatArea';
import { CustomMessageAction } from '../components/chat/CustomMessageCard';
import { CreateChannelModal } from '../components/chat/CreateChannelModal';
import { ReplyingTo } from '../components/chat/MessageInput';
import { Menu } from 'lucide-react';

export const ChatPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const otherUsers = useMemo(
    () => allUsersList.filter((u) => u.id !== currentUser.id),
    []
  );

  const [channels, setChannels] = useState<Channel[]>(initialChannels);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(initialChannels[2].id); // CS301 default
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [isMobileListOpen, setIsMobileListOpen] = useState(false);

  const [allMessages, setAllMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [dms, setDms] = useState<Record<string, DirectMessage[]>>(mockDirectMessages);

  const [prefillText, setPrefillText] = useState<string>('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Sync from URL search params
  useEffect(() => {
    const channelParam = searchParams.get('channel');
    const dmParam = searchParams.get('dm');
    const prefillParam = searchParams.get('prefill');

    if (prefillParam) {
      setPrefillText(prefillParam);
    }

    if (dmParam) {
      const targetUser = otherUsers.find((u) => u.id === dmParam);
      if (targetUser) {
        setActiveUserId(targetUser.id);
        setActiveChannelId(null);
      }
    } else if (channelParam) {
      const targetChannel = channels.find(
        (c) =>
          c.id.toLowerCase() === channelParam.toLowerCase() ||
          (c.courseCode && c.courseCode.toLowerCase() === channelParam.toLowerCase())
      );
      if (targetChannel) {
        setActiveChannelId(targetChannel.id);
        setActiveUserId(null);
      }
    }
  }, [searchParams, channels, otherUsers]);

  const activeChannel = activeChannelId
    ? channels.find((c) => c.id === activeChannelId) || channels[0]
    : null;
  const activeUser = activeUserId
    ? otherUsers.find((u) => u.id === activeUserId) || otherUsers[0]
    : null;

  const channelMessages = activeChannelId ? allMessages[activeChannelId] || [] : [];
  const activeUserDms = activeUser ? dms[activeUser.id] || [] : [];

  // Channel Message sender
  const handleSendChannelMessage = (
    text: string,
    attachmentName?: string,
    replyingTo?: ReplyingTo
  ) => {
    if (!activeChannelId) return;

    let finalContent = text;
    if (replyingTo) {
      finalContent = `> @${replyingTo.senderName}: "${replyingTo.content}"\n\n${text}`;
    }

    const newMsg: Message = {
      id: 'm-' + Date.now(),
      channelId: activeChannelId,
      sender: currentUser,
      content: finalContent,
      timestamp: 'Just now',
      attachments: attachmentName
        ? [
          {
            id: 'att-' + Date.now(),
            name: attachmentName,
            size: '2.4 MB',
            type: 'pdf',
            url: '#',
          },
        ]
        : undefined,
      reactions: [],
      threadReplies: [],
    };

    setAllMessages((prev) => ({
      ...prev,
      [activeChannelId]: [...(prev[activeChannelId] || []), newMsg],
    }));

    if (prefillText) setPrefillText('');
  };

  // Reactions in Channel
  const handleAddReaction = (messageId: string, emoji: string) => {
    if (!activeChannelId) return;

    setAllMessages((prev) => {
      const currentList = prev[activeChannelId] || [];
      const updated = currentList.map((m) => {
        if (m.id !== messageId) return m;
        const reactions = m.reactions ? [...m.reactions] : [];
        const existing = reactions.find((r) => r.emoji === emoji);
        if (existing) {
          if (existing.users.includes(currentUser.id)) {
            existing.count -= 1;
            existing.users = existing.users.filter((uid) => uid !== currentUser.id);
          } else {
            existing.count += 1;
            existing.users.push(currentUser.id);
          }
        } else {
          reactions.push({ emoji, count: 1, users: [currentUser.id] });
        }
        return { ...m, reactions: reactions.filter((r) => r.count > 0) };
      });
      return { ...prev, [activeChannelId]: updated };
    });
  };

  // Thread Reply
  const handleSendThreadReply = (parentId: string, text: string) => {
    if (!activeChannelId) return;

    const newReply: ThreadReply = {
      id: 'tr-' + Date.now(),
      sender: currentUser,
      content: text,
      timestamp: 'Just now',
    };

    setAllMessages((prev) => {
      const currentList = prev[activeChannelId] || [];
      const updated = currentList.map((m) => {
        if (m.id !== parentId) return m;
        const replies = m.threadReplies ? [...m.threadReplies, newReply] : [newReply];
        return { ...m, threadReplies: replies, threadCount: replies.length };
      });
      return { ...prev, [activeChannelId]: updated };
    });
  };

  // Poll Voting
  const handleVotePoll = (messageId: string, optionId: string) => {
    if (!activeChannelId) return;

    setAllMessages((prev) => {
      const currentList = prev[activeChannelId] || [];
      const updated = currentList.map((m) => {
        if (m.id !== messageId || !m.poll) return m;
        const updatedOptions = m.poll.options.map((opt) => {
          const isTarget = opt.id === optionId;
          const userAlreadyVoted = opt.votes.includes(currentUser.id);

          if (isTarget) {
            return {
              ...opt,
              votes: userAlreadyVoted
                ? opt.votes.filter((uid) => uid !== currentUser.id)
                : [...opt.votes, currentUser.id],
            };
          } else {
            // Remove from other options for single-choice polls
            return {
              ...opt,
              votes: opt.votes.filter((uid) => uid !== currentUser.id),
            };
          }
        });

        return { ...m, poll: { ...m.poll, options: updatedOptions } };
      });
      return { ...prev, [activeChannelId]: updated };
    });
  };

  // Poll Creation
  const handleCreatePoll = (pollData: Omit<Poll, 'id'>) => {
    if (!activeChannelId) return;

    const newPollMsg: Message = {
      id: 'm-poll-' + Date.now(),
      channelId: activeChannelId,
      sender: currentUser,
      content: `📊 ${pollData.question}`,
      timestamp: 'Just now',
      poll: {
        id: 'poll-' + Date.now(),
        ...pollData,
      },
      reactions: [],
      threadReplies: [],
    };

    setAllMessages((prev) => ({
      ...prev,
      [activeChannelId]: [...(prev[activeChannelId] || []), newPollMsg],
    }));
  };

  // Add members to squad/channel
  const handleAddMembers = (userIds: string[]) => {
    if (!activeChannelId) return;

    setChannels((prev) =>
      prev.map((c) => {
        if (c.id !== activeChannelId) return c;
        const currentMembers = c.members || [];
        const combined = Array.from(new Set([...currentMembers, ...userIds]));
        return {
          ...c,
          members: combined,
          memberCount: combined.length + 1,
        };
      })
    );
  };

  // Direct Message sender
  const handleSendDirectMessage = (
    text: string,
    attachmentName?: string,
    replyingTo?: ReplyingTo
  ) => {
    if (!activeUser) return;

    let finalContent = text;
    if (replyingTo) {
      finalContent = `> "${replyingTo.content}"\n\n${text}`;
    }
    if (attachmentName) {
      finalContent += `\n📎 [Attached: ${attachmentName}]`;
    }

    const newDm: DirectMessage = {
      id: 'dm-' + Date.now(),
      senderId: currentUser.id,
      receiverId: activeUser.id,
      text: finalContent,
      timestamp: 'Just now',
      isRead: true,
    };

    setDms((prev) => ({
      ...prev,
      [activeUser.id]: [...(prev[activeUser.id] || []), newDm],
    }));

    if (prefillText) setPrefillText('');
  };

  const applyCustomAction = (
    custom: CustomMessagePayload,
    action: CustomMessageAction
  ): CustomMessagePayload => {
    if (custom.type === 'team_invite' && action.type === 'respond_invite') {
      return {
        ...custom,
        status: action.status,
        currentSize: action.status === 'accepted' ? custom.currentSize + 1 : custom.currentSize,
      };
    }
    if (custom.type === 'team_join_request' && action.type === 'respond_join_request') {
      return { ...custom, status: action.status };
    }
    if (custom.type === 'session_rsvp' && action.type === 'rsvp_session') {
      const cleanNames = custom.goingNames.filter((n) => n !== currentUser.name);
      return {
        ...custom,
        myRsvp: action.rsvp,
        goingNames: action.rsvp === 'going' ? [...cleanNames, currentUser.name] : cleanNames,
      };
    }
    if (custom.type === 'binding_vote' && action.type === 'cast_binding_vote') {
      return {
        ...custom,
        options: custom.options.map((o) => {
          const withoutMe = o.voterIds.filter((id) => id !== currentUser.id);
          return o.id === action.optionId
            ? { ...o, voterIds: [...withoutMe, currentUser.id] }
            : { ...o, voterIds: withoutMe };
        }),
      };
    }
    if (custom.type === 'office_hours_booked' && action.type === 'cancel_office_hours') {
      return { ...custom, status: 'cancelled' };
    }
    return custom;
  };

  const handleChannelCustomAction = (messageId: string, action: CustomMessageAction) => {
    if (!activeChannelId) return;
    setAllMessages((prev) => ({
      ...prev,
      [activeChannelId]: (prev[activeChannelId] || []).map((m) =>
        m.id === messageId && m.custom
          ? { ...m, custom: applyCustomAction(m.custom, action) }
          : m
      ),
    }));
  };

  const handleDmCustomAction = (messageId: string, action: CustomMessageAction) => {
    if (!activeUser) return;
    setDms((prev) => ({
      ...prev,
      [activeUser.id]: (prev[activeUser.id] || []).map((m) =>
        m.id === messageId && m.custom
          ? { ...m, custom: applyCustomAction(m.custom, action) }
          : m
      ),
    }));
  };

  const handleSelectChannel = (id: string) => {
    setActiveChannelId(id);
    setActiveUserId(null);
    setIsMobileListOpen(false);
    setSearchParams({ channel: id }, { replace: true });
  };

  const handleSelectUser = (user: User) => {
    setActiveUserId(user.id);
    setActiveChannelId(null);
    setIsMobileListOpen(false);
    setSearchParams({ dm: user.id }, { replace: true });
  };

  const handleCreateChannel = (newChanData: Omit<Channel, 'id' | 'memberCount'>) => {
    const newChan: Channel = {
      id: 'ch-' + Date.now(),
      memberCount: 1,
      members: [currentUser.id],
      ...newChanData,
    };

    setChannels((prev) => [...prev, newChan]);
    setActiveChannelId(newChan.id);
    setActiveUserId(null);
    setIsMobileListOpen(false);
  };

  return (
    <div className="flex-1 flex min-w-0 h-full overflow-hidden relative">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex h-full shrink-0">
        <ChannelList
          channels={channels}
          activeChannelId={activeChannelId}
          onSelectChannel={handleSelectChannel}
          onCreateChannel={() => setIsCreateModalOpen(true)}
          users={otherUsers}
          activeUserId={activeUserId}
          onSelectUser={handleSelectUser}
          dms={dms}
        />
      </div>

      {/* Mobile Channels/DMs Slide-over Drawer */}
      {isMobileListOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setIsMobileListOpen(false)}
          />
          <div className="relative z-10 h-full">
            <ChannelList
              channels={channels}
              activeChannelId={activeChannelId}
              onSelectChannel={handleSelectChannel}
              onCreateChannel={() => {
                setIsMobileListOpen(false);
                setIsCreateModalOpen(true);
              }}
              users={otherUsers}
              activeUserId={activeUserId}
              onSelectUser={handleSelectUser}
              dms={dms}
            />
          </div>
        </div>
      )}

      {/* Main Conversation Canvas */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Mobile Channel/DM Switcher Bar */}
        <div className="md:hidden px-3 py-2 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileListOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 shadow-2xs cursor-pointer"
          >
            <Menu className="w-3.5 h-3.5 text-blue-600" />
            <span>Channels & DMs</span>
          </button>
          <span className="text-xs font-semibold text-slate-600 truncate">
            {activeChannel ? `#${activeChannel.name}` : activeUser?.name}
          </span>
        </div>
        {activeChannel ? (
          <ChatArea
            channel={activeChannel}
            messages={channelMessages}
            onSendMessage={handleSendChannelMessage}
            onAddReaction={handleAddReaction}
            onSendThreadReply={handleSendThreadReply}
            onVotePoll={handleVotePoll}
            onCreatePoll={handleCreatePoll}
            onAddMembers={handleAddMembers}
            onStartDirectMessage={handleSelectUser}
            onCustomAction={handleChannelCustomAction}
            prefillText={prefillText}
          />
        ) : activeUser ? (
          <DirectMessageChatArea
            recipient={activeUser}
            messages={activeUserDms}
            onSendMessage={handleSendDirectMessage}
            onCustomAction={handleDmCustomAction}
            prefillText={prefillText}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-slate-50 text-slate-400">
            <p className="text-sm font-medium">Select a channel or direct message to start chatting</p>
          </div>
        )}
      </div>

      {/* Create Squad/Channel Modal */}
      <CreateChannelModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateChannel={handleCreateChannel}
      />
    </div>
  );
};
