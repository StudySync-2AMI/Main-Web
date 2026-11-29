import React, { useState } from 'react';
import { mockLostAndFound } from '../data/campusExtendedData';
import { LostAndFoundItem } from '../types/campusLife';
import { currentUser } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';
import { 
  HelpCircle, 
  Search, 
  Plus, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';

export const LostAndFoundPage: React.FC = () => {
  const { t, language } = useTranslation();
  const isAr = language === 'ar';
  const [items, setItems] = useState<LostAndFoundItem[]>(mockLostAndFound);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'lost' | 'found'>('found');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const handlePostItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem: LostAndFoundItem = {
      id: 'lf-' + Date.now(),
      title,
      titleAr: title,
      type,
      location,
      date: new Date().toISOString().split('T')[0],
      description,
      contactUser: currentUser,
      status: 'active',
    };

    setItems([newItem, ...items]);
    setShowModal(false);
    setTitle('');
    setLocation('');
    setDescription('');
  };

  const filtered = items.filter((item) => {
    const matchType = filterType === 'ALL' || item.type === filterType;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
            {isAr ? 'لوحة المفقودات والأمانات الجامعية' : 'Campus Lost & Found Noticeboard'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'المفقودات في الحرم الجامعي والمدرجات' : 'Campus Lost & Found Hub'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'أبلغ عن متعلقات مفقودة أو اعثر على أمانات عثر عليها زملاؤك داخل المدرجات والمعامل والمكتبة.'
              : 'Report lost items or claim belongings found inside halls, labs, and campus grounds.'}
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إبلاغ عن مفقود / معثور عليه' : 'Report Item'}</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
          {[
            { id: 'ALL', label: isAr ? 'كافة المنشورات' : 'All Items' },
            { id: 'found', label: isAr ? 'أشياء تم العثور عليها' : 'Found Items' },
            { id: 'lost', label: isAr ? 'أشياء مفقودة' : 'Lost Items' },
          ].map((pill) => (
            <button
              key={pill.id}
              onClick={() => setFilterType(pill.id)}
              className={`text-xs px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                filterType === pill.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'بحث عن حاسبة، كارنيه، شاحن، مكان...' : 'Search calculator, ID card, location...'}
            className="w-full pl-9 rtl:pr-9 rtl:pl-3 pr-3 py-2 text-xs bg-white text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 shadow-2xs"
          />
        </div>
      </div>

      {/* Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const isFound = item.type === 'found';

          return (
            <div
              key={item.id}
              className="bg-white border border-slate-200 hover:border-teal-400 rounded-3xl p-5 shadow-xs transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      isFound
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}
                  >
                    {isFound ? (isAr ? 'تم العثور عليه' : 'Found') : (isAr ? 'مفقود' : 'Lost')}
                  </span>

                  <span className="text-[11px] text-slate-400 font-semibold">{item.date}</span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 mb-1 leading-snug">
                  {isAr ? item.titleAr : item.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">{item.description}</p>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
              </div>

              {/* Contact Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img
                    src={item.contactUser.avatar}
                    alt={item.contactUser.name}
                    className="w-6 h-6 rounded-lg object-cover"
                  />
                  <span className="font-semibold text-slate-800 truncate text-[11px]">
                    {item.contactUser.name}
                  </span>
                </div>

                <button
                  onClick={() => alert(`Starting message with ${item.contactUser.name} regarding: ${item.title}`)}
                  className="flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-xl border border-teal-200 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-3 h-3" />
                  <span>{isAr ? 'تواصل مع الناشر' : 'Contact'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Report Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">
                {isAr ? 'إبلاغ عن غرض مفقود / معثور عليه' : 'Report Item'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePostItem} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'نوع البلاغ:' : 'Report Type:'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setType('found')}
                    className={`py-2 rounded-xl font-bold border transition-all cursor-pointer ${
                      type === 'found' ? 'bg-emerald-50 text-emerald-800 border-emerald-400' : 'bg-slate-50'
                    }`}
                  >
                    {isAr ? 'عثرت على شيء' : 'Found an Item'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('lost')}
                    className={`py-2 rounded-xl font-bold border transition-all cursor-pointer ${
                      type === 'lost' ? 'bg-rose-50 text-rose-800 border-rose-400' : 'bg-slate-50'
                    }`}
                  >
                    {isAr ? 'فقدت شيئاً مني' : 'Lost an Item'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'اسم الغرض / الوصف الأساسي:' : 'Item Name:'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Casio Calculator / Blue Notebook"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'المكان المحدد في الكلية:' : 'Location:'}
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Auditorium 2 / Library 2nd Floor"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'تفاصيل إضافية:' : 'Description & Details:'}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-sm cursor-pointer"
                >
                  {isAr ? 'نشر البلاغ' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

