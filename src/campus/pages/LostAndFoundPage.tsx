import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  MapPin,
  CheckCircle2,
  MessageSquare,
  X,
  Check,
  Shield,
  Upload,
  ImageOff,
} from 'lucide-react';
import { mockLostAndFound } from '../data/campusExtendedData';
import { LostAndFoundItem } from '../types/campusLife';
import { currentUser } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';

interface EnhancedItem extends LostAndFoundItem {
  custody?: string;
  imageUrl?: string;
}

const SAMPLE_PHOTOS: Record<string, string> = {
  'lf-1':
    'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=600&q=80',
  'lf-3':
    'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
};

export const LostAndFoundPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [items, setItems] = useState<EnhancedItem[]>(() =>
    mockLostAndFound.map((item, idx) => ({
      ...item,
      custody:
        item.type === 'found'
          ? idx % 2 === 0
            ? 'At Bldg A Security Desk'
            : 'Held by Finder'
          : undefined,
      imageUrl: SAMPLE_PHOTOS[item.id],
    }))
  );

  const [filterType, setFilterType] = useState<'ALL' | 'found' | 'lost' | 'resolved'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Report Modal
  const [showReportModal, setShowReportModal] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'lost' | 'found'>('found');
  const [location, setLocation] = useState('');
  const [custody, setCustody] = useState('Held by Finder');
  const [description, setDescription] = useState('');
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);

  // Claim / Contact Modal
  const [claimItem, setClaimItem] = useState<EnhancedItem | null>(null);
  const [claimMessage, setClaimMessage] = useState('');
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handlePostItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem: EnhancedItem = {
      id: 'lf-' + Date.now(),
      title: title.trim(),
      titleAr: title.trim(),
      type,
      location: location.trim(),
      custody: type === 'found' ? custody : undefined,
      date: new Date().toISOString().split('T')[0],
      description: description.trim(),
      contactUser: currentUser,
      status: 'active',
      imageUrl: photoPreview,
    };

    setItems((prev) => [newItem, ...prev]);
    setShowReportModal(false);
    setTitle('');
    setLocation('');
    setDescription('');
    setPhotoPreview(undefined);
    showToast(isAr ? 'تم نشر البلاغ بنجاح' : 'Item posted to Lost & Found');
  };

  const handleSendClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimItem || !claimMessage.trim()) return;
    showToast(
      isAr
        ? `تم إرسال رسالتك إلى ${claimItem.contactUser.name}`
        : `Verification message sent to ${claimItem.contactUser.name}`
    );
    setClaimMessage('');
    setClaimItem(null);
  };

  const markResolved = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status: 'resolved' } : it)));
    showToast(isAr ? 'تم تحديث الحالة إلى: تم الاستلام' : 'Marked as returned / resolved');
  };

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (filterType === 'resolved' && item.status !== 'resolved') return false;
      if (filterType === 'found' && (item.type !== 'found' || item.status === 'resolved'))
        return false;
      if (filterType === 'lost' && (item.type !== 'lost' || item.status === 'resolved'))
        return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${item.title} ${item.titleAr} ${item.location} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, filterType, searchQuery]);

  const counts = useMemo(() => {
    const found = items.filter((i) => i.type === 'found' && i.status === 'active').length;
    const lost = items.filter((i) => i.type === 'lost' && i.status === 'active').length;
    const resolved = items.filter((i) => i.status === 'resolved').length;
    return { found, lost, resolved };
  }, [items]);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? 'المفقودات والأمانات الجامعية' : 'Campus Lost & Found'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? `${counts.found} معثور عليه • ${counts.lost} مفقود • ${counts.resolved} تم تسليمه`
                : `${counts.found} found • ${counts.lost} lost • ${counts.resolved} returned`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowReportModal(true)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إبلاغ عن غرض' : 'Report Lost / Found'}</span>
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row gap-3 md:items-center justify-between shadow-2xs">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr
                  ? 'ابحث عن كارنيه، آلة حاسبة، شاحن، قاعة...'
                  : 'Search ID card, calculator, charger, hall...'
              }
              className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            {(
              [
                { id: 'ALL', label: isAr ? 'الكل' : 'All' },
                { id: 'found', label: isAr ? 'معثور عليه' : 'Found' },
                { id: 'lost', label: isAr ? 'مفقود' : 'Lost' },
                { id: 'resolved', label: isAr ? 'تم التسليم' : 'Returned' },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilterType(pill.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                  filterType === pill.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
            {isAr ? 'لا توجد عناصر مطابقة للبحث.' : 'No matching items found.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item) => {
              const isFound = item.type === 'found';
              const isResolved = item.status === 'resolved';

              return (
                <article
                  key={item.id}
                  className={`bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-3 ${
                    isResolved ? 'opacity-70' : ''
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          isResolved
                            ? 'bg-slate-100 text-slate-600 border-slate-200'
                            : isFound
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {isResolved
                          ? isAr
                            ? 'تم التسليم'
                            : 'Returned'
                          : isFound
                            ? isAr
                              ? 'معثور عليه'
                              : 'Found'
                            : isAr
                              ? 'مفقود'
                              : 'Lost'}
                      </span>

                      <span className="text-[11px] text-slate-400 font-mono">{item.date}</span>
                    </div>

                    {item.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setLightboxUrl(item.imageUrl!)}
                        className="block w-full overflow-hidden rounded-xl border border-slate-200 cursor-pointer group"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-40 object-cover group-hover:scale-[1.02] transition-transform"
                        />
                      </button>
                    ) : (
                      <div className="w-full h-40 rounded-xl border border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center gap-1.5 text-slate-400">
                        <ImageOff className="w-5 h-5" />
                        <span className="text-[11px] font-medium">
                          {isAr ? 'لا توجد صورة مرفقة' : 'No picture provided'}
                        </span>
                      </div>
                    )}

                    <h3 className="font-bold text-sm text-slate-900 leading-snug">
                      {isAr ? item.titleAr : item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

                    <div className="space-y-1 pt-1 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </div>
                      {item.custody && (
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                          <Shield className="w-3.5 h-3.5 shrink-0" />
                          <span>{item.custody}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={item.contactUser.avatar}
                        alt={item.contactUser.name}
                        className="w-6 h-6 rounded-lg object-cover shrink-0"
                      />
                      <span className="font-semibold text-slate-700 truncate text-[11px]">
                        {item.contactUser.name}
                      </span>
                    </div>

                    {!isResolved && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        {item.contactUser.id === currentUser.id && (
                          <button
                            type="button"
                            onClick={() => markResolved(item.id)}
                            className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px] cursor-pointer"
                          >
                            {isAr ? 'تم الاستلام' : 'Mark Returned'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setClaimItem(item)}
                          className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>
                            {isFound
                              ? isAr
                                ? 'استلام / تواصل'
                                : 'Claim'
                              : isAr
                                ? 'تواصل'
                                : 'I Found It'}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Claim / Contact Modal */}
      {claimItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setClaimItem(null)}
        >
          <form
            onSubmit={handleSendClaim}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  {claimItem.type === 'found'
                    ? isAr
                      ? 'طلب استلام غرض'
                      : 'Verify & Claim Item'
                    : isAr
                      ? 'إبلاغ صاحب الغرض'
                      : 'Message Owner'}
                </h3>
                <p className="text-[11px] text-slate-500 mt-0.5">{claimItem.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setClaimItem(null)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {claimItem.custody && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{claimItem.custody}</span>
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {claimItem.type === 'found'
                  ? isAr
                    ? 'اكتب علامة مميزة لإثبات الملكية:'
                    : 'Describe a distinguishing detail to verify ownership:'
                  : isAr
                    ? 'أين يمكنهم استلام الغرض منك؟'
                    : 'Let them know where/when they can pick it up:'}
              </label>
              <textarea
                rows={3}
                required
                value={claimMessage}
                onChange={(e) => setClaimMessage(e.target.value)}
                placeholder={
                  claimItem.type === 'found'
                    ? 'e.g. Has a blue sticker on the back / last 4 digits of ID...'
                    : 'e.g. Left it at Building A Security Desk or meet at 1 PM...'
                }
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {isAr ? `إرسال إلى ${claimItem.contactUser.name}` : `Send to ${claimItem.contactUser.name}`}
            </button>
          </form>
        </div>
      )}

      {/* Report Item Modal */}
      {showReportModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowReportModal(false)}
        >
          <form
            onSubmit={handlePostItem}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-3.5 text-xs max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                {isAr ? 'إبلاغ عن مفقود / معثور عليه' : 'Report Lost or Found Item'}
              </h3>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setType('found')}
                className={`h-9 rounded-xl font-bold border cursor-pointer ${
                  type === 'found'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-400'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {isAr ? 'عثرت على غرض' : 'Found an Item'}
              </button>
              <button
                type="button"
                onClick={() => setType('lost')}
                className={`h-9 rounded-xl font-bold border cursor-pointer ${
                  type === 'lost'
                    ? 'bg-rose-50 text-rose-800 border-rose-400'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {isAr ? 'فقدت غرضاً' : 'Lost an Item'}
              </button>
            </div>

            {type === 'found' && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'مكان الأمانة' : 'Item Custody'}
                </label>
                <select
                  value={custody}
                  onChange={(e) => setCustody(e.target.value)}
                  className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="Held by Finder">Held by Me</option>
                  <option value="At Bldg A Security Desk">Bldg A Security Desk</option>
                  <option value="At Student Affairs Office">Student Affairs Desk</option>
                </select>
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {isAr ? 'اسم الغرض' : 'Item Name'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. University ID Card / Black Backpack"
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {isAr ? 'المكان المحدد' : 'Location Found / Lost'}
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Auditorium 2, 3rd row"
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {isAr ? 'الوصف' : 'Description'}
              </label>
              <textarea
                rows={2}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Color, brand, or helpful details (avoid revealing private ID numbers)"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            {photoPreview ? (
              <div className="relative rounded-xl overflow-hidden border border-slate-200">
                <img src={photoPreview} alt="Preview" className="w-full h-36 object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotoPreview(undefined)}
                  className="absolute top-2 right-2 h-7 px-2.5 rounded-lg bg-slate-900/75 text-white text-[11px] font-bold cursor-pointer hover:bg-slate-900"
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="block border border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-3 text-center cursor-pointer bg-slate-50/70">
                <input type="file" accept="image/*" onChange={handlePhotoChange} className="sr-only" />
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                  <Upload className="w-3.5 h-3.5 text-blue-600" />
                  {isAr ? 'إرفاق صورة (اختياري)' : 'Attach photo (optional)'}
                </span>
              </label>
            )}

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {isAr ? 'نشر البلاغ' : 'Publish Report'}
            </button>
          </form>
        </div>
      )}

      {/* Photo Lightbox */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs"
          onClick={() => setLightboxUrl(null)}
        >
          <div className="relative max-w-xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              className="absolute -top-10 right-0 text-white hover:text-slate-200 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxUrl}
              alt="Item preview"
              className="w-full max-h-[80vh] object-contain rounded-2xl bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};
