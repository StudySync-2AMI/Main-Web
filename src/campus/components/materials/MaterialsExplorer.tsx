import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseMaterial, CourseSubject, MaterialType } from '../../types/material';
import { 
  FileText, 
  Download, 
  Heart, 
  Bookmark, 
  Search, 
  Filter, 
  Upload, 
  Plus, 
  Check, 
  BookOpen, 
  Layers, 
  FileCheck2,
  FolderOpen,
  MessageSquare,
  CheckCircle2
} from 'lucide-react';

interface MaterialsExplorerProps {
  courses: CourseSubject[];
  materials: CourseMaterial[];
  onUploadMaterial: (newMat: Partial<CourseMaterial>) => void;
}

export const MaterialsExplorer: React.FC<MaterialsExplorerProps> = ({
  courses,
  materials,
  onUploadMaterial,
}) => {
  const navigate = useNavigate();
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<string>('ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);

  // New Material form state
  const [title, setTitle] = useState('');
  const [courseCode, setCourseCode] = useState(courses[0]?.code || 'CS301');
  const [type, setType] = useState<MaterialType>('lecture');
  const [fileSize, setFileSize] = useState('3.2 MB');
  const [fileType, setFileType] = useState<'pdf' | 'pptx' | 'zip' | 'py'>('pdf');

  const filteredMaterials = materials.filter((m) => {
    const matchCourse = selectedCourse === 'ALL' || m.courseCode === selectedCourse;
    const matchType = selectedType === 'ALL' || m.type === selectedType;
    const matchSearch =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCourse && matchType && matchSearch;
  });

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onUploadMaterial({
      title,
      courseCode,
      courseName: courses.find((c) => c.code === courseCode)?.title || courseCode,
      type,
      fileSize,
      fileType,
      uploadedBy: 'Kareem Tarek',
      uploaderRole: 'student',
      uploadDate: new Date().toISOString().split('T')[0],
      downloadCount: 1,
      likes: 0,
      semester: 'Fall 2026',
    });

    setTitle('');
    setShowUploadModal(false);
  };

  const typeTabs: { id: string; label: string }[] = [
    { id: 'ALL', label: 'All Files' },
    { id: 'lecture', label: 'Lectures' },
    { id: 'lab', label: 'Labs & Sections' },
    { id: 'summary', label: 'Summaries & Cheatsheets' },
    { id: 'past-exam', label: 'Past Exams & Models' },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Top Bar */}
      <div className="p-6 bg-white border-b border-slate-200 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">
              Academic Materials & Course Drive
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Official faculty slides, TA lab codes, student summaries, and previous years' exams.
            </p>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all self-start md:self-auto"
          >
            <Upload className="w-4 h-4" />
            <span>Contribute Material</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {/* Course select */}
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="text-xs font-medium bg-slate-100 border border-slate-300 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:border-teal-500"
          >
            <option value="ALL">All Enrolled Courses</option>
            {courses.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} - {c.title}
              </option>
            ))}
          </select>

          {/* Type filters */}
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
            {typeTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedType(tab.id)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                  selectedType === tab.id
                    ? 'bg-white text-teal-700 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, keyword, or author..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-100 text-slate-800 rounded-lg border border-slate-200 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>
      </div>

      {/* Materials Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        {filteredMaterials.length === 0 ? (
          <div className="text-center py-16 text-slate-400">
            <FolderOpen className="w-12 h-12 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-semibold text-slate-600">No materials found</p>
            <p className="text-xs">Try selecting a different filter or search keyword.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMaterials.map((mat) => {
              const badgeColors: Record<MaterialType, string> = {
                lecture: 'bg-blue-100 text-blue-800 border-blue-200',
                lab: 'bg-emerald-100 text-emerald-800 border-emerald-200',
                summary: 'bg-amber-100 text-amber-800 border-amber-200',
                'past-exam': 'bg-rose-100 text-rose-800 border-rose-200',
                assignment: 'bg-indigo-100 text-indigo-800 border-indigo-200',
                reference: 'bg-slate-100 text-slate-800 border-slate-200',
              };

              return (
                <div
                  key={mat.id}
                  className="bg-white border border-slate-200 hover:border-teal-500/50 rounded-xl p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                        {mat.courseCode}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          badgeColors[mat.type]
                        }`}
                      >
                        {mat.type.toUpperCase()}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-teal-700 transition-colors line-clamp-2 mb-2">
                      {mat.title}
                    </h4>

                    <div className="text-[11px] text-slate-500 space-y-1 mb-4">
                      <p>
                        Uploaded by: <span className="text-slate-700 font-medium">{mat.uploadedBy}</span>
                      </p>
                      <p>
                        Date: {mat.uploadDate} • Size: {mat.fileSize} ({mat.fileType.toUpperCase()})
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <Download className="w-3.5 h-3.5" />
                        {mat.downloadCount}
                      </span>
                      <span className="flex items-center gap-1 text-rose-500">
                        <Heart className="w-3.5 h-3.5 fill-rose-500" />
                        {mat.likes}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => navigate(`/student/campus/chat?channel=ch-${mat.courseCode.toLowerCase()}`)}
                        className="p-1.5 text-slate-500 hover:text-teal-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                        title={`Open #${mat.courseCode} discussion`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setDownloadedId(mat.id);
                          setTimeout(() => setDownloadedId(null), 2000);
                        }}
                        className={`flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                          downloadedId === mat.id
                            ? 'bg-emerald-600 text-white border-transparent'
                            : 'text-teal-700 hover:text-white bg-teal-50 hover:bg-teal-600 border-teal-200 hover:border-transparent'
                        }`}
                      >
                        {downloadedId === mat.id ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-3.5 h-3.5" />
                            <span>Download</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-base">Share Study Material</h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Material Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Lec 08: Bellman-Ford Shortest Paths"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Course
                </label>
                <select
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500 bg-white"
                >
                  {courses.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} - {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as MaterialType)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500 bg-white"
                  >
                    <option value="lecture">Lecture Slides</option>
                    <option value="lab">Lab / Code</option>
                    <option value="summary">Summary Sheet</option>
                    <option value="past-exam">Past Exam</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    File Type
                  </label>
                  <select
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500 bg-white"
                  >
                    <option value="pdf">PDF Document</option>
                    <option value="pptx">PowerPoint (.pptx)</option>
                    <option value="zip">Archive (.zip)</option>
                    <option value="py">Python (.py)</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-lg shadow-sm"
                >
                  Publish Material
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

