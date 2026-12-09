import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FileText,
  Image as ImageIcon,
  Mic,
  Paperclip,
  Pause,
  Play,
  Plus,
  Square,
  StickyNote,
  Trash2,
  Undo2,
} from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';
import { ArchivalStampBadge } from '../../../shared/ui/AtelierPrimitives';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  addVaultArtifact,
  PersonalArtifact,
  PersonalArtifactType,
  PersonalNoteTag,
  removeVaultArtifact,
  restoreVaultArtifact,
} from '../../../store/slices/vaultSlice';

interface CoursePersonalVaultTabProps {
  courseCode: string;
}

export const CoursePersonalVaultTab: React.FC<CoursePersonalVaultTabProps> = ({
  courseCode,
}) => {
  const { t } = useTranslation('campus');
  const dispatch = useAppDispatch();
  const allVaultItems = useAppSelector((s) => s.vault.items);
  const artifacts = useMemo(
    () => allVaultItems.filter((a) => a.courseCode === courseCode),
    [allVaultItems, courseCode]
  );
  const [typeFilter, setTypeFilter] = useState<'all' | PersonalArtifactType>('all');
  const [composer, setComposer] = useState<'none' | 'note' | 'voice'>('none');
  const [deletedUndo, setDeletedUndo] = useState<PersonalArtifact | null>(null);

  // Note form
  const [noteTag, setNoteTag] = useState<PersonalNoteTag>('summary');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteBody, setNoteBody] = useState('');

  // Voice recording
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [voiceTitle, setVoiceTitle] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      audioElRef.current?.pause();
    };
  }, []);

  const filtered = useMemo(
    () =>
      typeFilter === 'all'
        ? artifacts
        : artifacts.filter((a) => a.type === typeFilter),
    [artifacts, typeFilter]
  );

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;
    dispatch(
      addVaultArtifact({
        courseCode,
        type: 'note',
        tag: noteTag,
        title: noteTitle.trim() || t('ui.campus_components_Vault.untitled_note'),
        body: noteBody.trim(),
      })
    );
    setNoteTitle('');
    setNoteBody('');
    setComposer('none');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      dispatch(
        addVaultArtifact({
          courseCode,
          type: 'image',
          title: file.name.replace(/\.[^/.]+$/, ''),
          fileName: file.name,
          fileSizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
          dataUrl: typeof reader.result === 'string' ? reader.result : undefined,
        })
      );
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    dispatch(
      addVaultArtifact({
        courseCode,
        type: 'file',
        title: file.name.replace(/\.[^/.]+$/, ''),
        fileName: file.name,
        fileSizeLabel: `${Math.max(1, Math.round(file.size / 1024))} KB`,
      })
    );
    e.target.value = '';
  };

  const startRecording = async () => {
    setRecordSeconds(0);
    setIsRecording(true);
    timerRef.current = window.setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      audioChunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
      };
      mr.start();
      mediaRecorderRef.current = mr;
    } catch {
      // Fallback timer-only simulation if microphone permission is unavailable
      mediaRecorderRef.current = null;
    }
  };

  const stopAndSaveRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const duration = Math.max(1, recordSeconds);
    const title = voiceTitle.trim() || `${courseCode} Voice Note`;

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      const mr = mediaRecorderRef.current;
      mr.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          dispatch(
            addVaultArtifact({
              courseCode,
              type: 'voice',
              title,
              durationSeconds: duration,
              dataUrl: typeof reader.result === 'string' ? reader.result : undefined,
            })
          );
        };
        reader.readAsDataURL(blob);
        mr.stream.getTracks().forEach((tr) => tr.stop());
      };
      mr.stop();
    } else {
      dispatch(
        addVaultArtifact({
          courseCode,
          type: 'voice',
          title,
          durationSeconds: duration,
        })
      );
    }

    setIsRecording(false);
    setRecordSeconds(0);
    setVoiceTitle('');
    setComposer('none');
  };

  const togglePlayVoice = (item: PersonalArtifact) => {
    if (playingId === item.id) {
      audioElRef.current?.pause();
      setPlayingId(null);
      return;
    }
    audioElRef.current?.pause();
    if (item.dataUrl) {
      const audio = new Audio(item.dataUrl);
      audio.onended = () => setPlayingId(null);
      audio.play().catch(() => setPlayingId(null));
      audioElRef.current = audio;
    } else {
      window.setTimeout(() => setPlayingId((prev) => (prev === item.id ? null : prev)), 2500);
    }
    setPlayingId(item.id);
  };

  const handleDelete = (id: string) => {
    const target = artifacts.find((a) => a.id === id) || null;
    dispatch(removeVaultArtifact(id));
    if (target) setDeletedUndo(target);
  };

  const handleUndoDelete = () => {
    if (!deletedUndo) return;
    dispatch(restoreVaultArtifact(deletedUndo));
    setDeletedUndo(null);
  };

  const fmtDuration = (secs = 0) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const spineColor = (type: PersonalArtifactType) => {
    if (type === 'note') return 'border-l-4 border-l-amber-500';
    if (type === 'voice') return 'border-l-4 border-l-rose-500';
    if (type === 'image') return 'border-l-4 border-l-emerald-500';
    return 'border-l-4 border-l-blue-500';
  };

  return (
    <div className="p-4 sm:p-5 bg-[#f8fafc] space-y-4">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Action Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {t('ui.campus_components_Vault.personal_vault_title')} ({artifacts.length})
            </h2>
            <p className="text-xs text-slate-500">
              {t('ui.campus_components_Vault.personal_vault_subtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setComposer((c) => (c === 'note' ? 'none' : 'note'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t('ui.campus_components_Vault.write_note')}</span>
            </button>

            <button
              type="button"
              onClick={() => setComposer((c) => (c === 'voice' ? 'none' : 'voice'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{t('ui.campus_components_Vault.voice_memo')}</span>
            </button>

            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-semibold cursor-pointer">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{t('ui.campus_components_Vault.upload_photo')}</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>

            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-semibold cursor-pointer">
              <Paperclip className="w-3.5 h-3.5" />
              <span>{t('ui.campus_components_Vault.attach_file')}</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.zip"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Undo Delete Banner */}
        {deletedUndo && (
          <div className="bg-slate-900 text-white rounded-xl px-4 py-2.5 flex items-center justify-between text-xs">
            <span>
              {t('ui.campus_components_Vault.deleted_item')}: <strong>{deletedUndo.title}</strong>
            </span>
            <button
              type="button"
              onClick={handleUndoDelete}
              className="inline-flex items-center gap-1 font-bold text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>{t('ui.campus_components_Vault.undo')}</span>
            </button>
          </div>
        )}

        {/* Note Composer */}
        {composer === 'note' && (
          <form
            onSubmit={handleSaveNote}
            className="bg-white border border-amber-200 rounded-2xl p-4 shadow-xs space-y-3 text-xs"
          >
            <div className="flex flex-wrap items-center gap-2">
              {(['summary', 'reminder', 'question'] as PersonalNoteTag[]).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setNoteTag(tag)}
                  className={`px-2.5 py-1 rounded-lg border font-semibold capitalize cursor-pointer ${
                    noteTag === tag
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder={t('ui.campus_components_Vault.note_title_placeholder')}
              className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
            <textarea
              rows={3}
              required
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              placeholder={t('ui.campus_components_Vault.note_body_placeholder')}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setComposer('none')}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 font-semibold cursor-pointer"
              >
                {t('ui.campus_components_Vault.cancel')}
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-slate-900 text-white font-bold cursor-pointer"
              >
                {t('ui.campus_components_Vault.save_note')}
              </button>
            </div>
          </form>
        )}

        {/* Voice Recorder */}
        {composer === 'voice' && (
          <div className="bg-white border border-rose-200 rounded-2xl p-4 shadow-xs space-y-3 text-xs">
            <input
              type="text"
              value={voiceTitle}
              onChange={(e) => setVoiceTitle(e.target.value)}
              placeholder={t('ui.campus_components_Vault.voice_title_placeholder')}
              className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-rose-400"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-base font-extrabold text-rose-700">
                {fmtDuration(recordSeconds)}
              </span>
              <div className="flex items-center gap-2">
                {!isRecording ? (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{t('ui.campus_components_Vault.start_recording')}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopAndSaveRecording}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer"
                  >
                    <Square className="w-3.5 h-3.5" />
                    <span>{t('ui.campus_components_Vault.stop_and_save')}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              { id: 'all', label: t('ui.campus_components_Vault.filter_all') },
              { id: 'note', label: t('ui.campus_components_Vault.filter_notes') },
              { id: 'voice', label: t('ui.campus_components_Vault.filter_voice') },
              { id: 'image', label: t('ui.campus_components_Vault.filter_photos') },
              { id: 'file', label: t('ui.campus_components_Vault.filter_files') },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTypeFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                typeFilter === f.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Artifacts Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
            {t('ui.campus_components_Vault.empty_vault')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filtered.map((item) => (
              <div
                key={item.id}
                className={`bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-2.5 ${spineColor(
                  item.type
                )}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <ArchivalStampBadge
                      label={item.tag || item.type}
                      tone={
                        item.type === 'note'
                          ? 'amber'
                          : item.type === 'voice'
                            ? 'terracotta'
                            : item.type === 'image'
                              ? 'sage'
                              : 'oxford'
                      }
                    />
                    <span className="text-[11px] text-slate-400">{item.createdAt}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Delete artifact"
                    className="p-1 text-slate-400 hover:text-rose-600 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  {item.type === 'note' && <StickyNote className="w-3.5 h-3.5 text-amber-600 shrink-0" />}
                  {item.type === 'voice' && <Mic className="w-3.5 h-3.5 text-rose-600 shrink-0" />}
                  {item.type === 'image' && <ImageIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                  {item.type === 'file' && <FileText className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
                  <span className="truncate">{item.title}</span>
                </h3>

                {item.body && (
                  <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {item.body}
                  </p>
                )}

                {item.type === 'image' && item.dataUrl && (
                  <img
                    src={item.dataUrl}
                    alt={item.title}
                    className="w-full max-h-44 object-cover rounded-xl border border-slate-200"
                  />
                )}

                {item.type === 'voice' && (
                  <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => togglePlayVoice(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                    >
                      {playingId === item.id ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {playingId === item.id
                          ? t('ui.campus_components_Vault.pause')
                          : t('ui.campus_components_Vault.play')}
                      </span>
                    </button>
                    <span className="font-mono text-xs font-bold text-slate-600">
                      {fmtDuration(item.durationSeconds)}
                    </span>
                  </div>
                )}

                {item.fileName && item.type === 'file' && (
                  <p className="text-[11px] font-mono text-slate-500">
                    {item.fileName} · {item.fileSizeLabel}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

