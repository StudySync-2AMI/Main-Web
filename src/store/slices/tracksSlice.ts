import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type CareerTrackSlug =
  | 'mobile'
  | 'frontend'
  | 'backend'
  | 'fullstack'
  | 'game_dev'
  | 'embedded_iot'
  | 'ai_ml'
  | 'data_science'
  | 'data_engineering'
  | 'cybersecurity'
  | 'cloud_devops'
  | 'networking'
  | 'ui_ux'
  | 'qa_testing'
  | 'problem_solving';

export type TrackAlertScope = 'all' | 'courses' | 'trainings';

export interface TrackPreferences {
  primaryTrack: CareerTrackSlug;
  selectedTracks: CareerTrackSlug[];
  alertsEnabled: boolean;
  alertScope: TrackAlertScope;
  enrolledResourceIds: string[];
}

export interface CareerTrackMeta {
  slug: CareerTrackSlug;
  codeTag: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
}

export const CAREER_TRACKS: CareerTrackMeta[] = [
  { slug: 'ai_ml', codeTag: 'TRK-AI', title: 'AI & Machine Learning', titleAr: 'الذكاء الاصطناعي وتعلم الآلة', subtitle: 'Deep learning, LLMs, computer vision & MLOps.', subtitleAr: 'التعلم العميق، النماذج اللغوية، الرؤية الحاسوبية.' },
  { slug: 'frontend', codeTag: 'TRK-FE', title: 'Frontend Engineering', titleAr: 'تطوير الواجهات الأمامية', subtitle: 'React, TypeScript, modern CSS & performance.', subtitleAr: 'ريأكت، تايب سكريبت، وتجربة المستخدم.' },
  { slug: 'backend', codeTag: 'TRK-BE', title: 'Backend Systems', titleAr: 'تطوير الأنظمة الخلفية', subtitle: 'APIs, distributed databases, caching & queues.', subtitleAr: 'واجهات البرمجة، قواعد البيانات، والأنظمة الموزعة.' },
  { slug: 'fullstack', codeTag: 'TRK-FS', title: 'Full-Stack Web', titleAr: 'تطوير الويب المتكامل', subtitle: 'End-to-end web products from DB to UI.', subtitleAr: 'بناء تطبيقات ويب متكاملة من الخادم للواجهة.' },
  { slug: 'mobile', codeTag: 'TRK-MOB', title: 'Mobile Development', titleAr: 'تطوير تطبيقات الموبايل', subtitle: 'Flutter, Dart, native bridges & offline-first apps.', subtitleAr: 'فلاتر، دارت، وبناء تطبيقات الهاتف.' },
  { slug: 'data_science', codeTag: 'TRK-DS', title: 'Data Science & Analytics', titleAr: 'علم البيانات والتحليلات', subtitle: 'Statistical modeling, Pandas & visualization.', subtitleAr: 'التحليل الإحصائي، بايثون، واستخراج الرؤى.' },
  { slug: 'data_engineering', codeTag: 'TRK-DE', title: 'Data Engineering', titleAr: 'هندسة البيانات', subtitle: 'ETL pipelines, Spark, Warehouses & streaming.', subtitleAr: 'خطوط البيانات، سبارك، ومستودعات البيانات.' },
  { slug: 'cybersecurity', codeTag: 'TRK-SEC', title: 'Cybersecurity', titleAr: 'الأمن السيبراني', subtitle: 'AppSec, penetration testing & network defense.', subtitleAr: 'اختبار الاختراق، أمن التطبيقات والشبكات.' },
  { slug: 'cloud_devops', codeTag: 'TRK-CLD', title: 'Cloud & DevOps', titleAr: 'الحوسبة السحابية وDevOps', subtitle: 'Docker, Kubernetes, CI/CD & cloud infra.', subtitleAr: 'دوكر، كوبرنيتس، وأتمتة النشر السحابي.' },
  { slug: 'embedded_iot', codeTag: 'TRK-IOT', title: 'Embedded & IoT', titleAr: 'الأنظمة المدمجة وإنترنت الأشياء', subtitle: 'Microcontrollers, RTOS, firmware & sensors.', subtitleAr: 'المتحكمات الدقيقة، البرمجيات المدمجة.' },
  { slug: 'game_dev', codeTag: 'TRK-GME', title: 'Game Development', titleAr: 'تطوير الألعاب', subtitle: 'Unity, Unreal, 3D math & physics engines.', subtitleAr: 'محركات الألعاب، الرسوميات ثلاثية الأبعاد.' },
  { slug: 'networking', codeTag: 'TRK-NET', title: 'Networking & Infra', titleAr: 'الشبكات والبنية التحتية', subtitle: 'Routing, CCNA/CCNP, TCP/IP & SDN.', subtitleAr: 'بروتوكولات الشبكات، التوجيه والأمان.' },
  { slug: 'ui_ux', codeTag: 'TRK-UX', title: 'UI / UX Product Design', titleAr: 'تصميم واجهات وتجربة المستخدم', subtitle: 'Figma systems, prototyping & usability testing.', subtitleAr: 'أنظمة التصميم، فيجما، واختبار قابلية الاستخدام.' },
  { slug: 'qa_testing', codeTag: 'TRK-QA', title: 'QA & Test Automation', titleAr: 'ضمان الجودة والاختبار الآلي', subtitle: 'Playwright, Cypress, API testing & CI gates.', subtitleAr: 'اختبار البرمجيات الآلي وضمان الجودة.' },
  { slug: 'problem_solving', codeTag: 'TRK-CP', title: 'Competitive Programming', titleAr: 'البرمجة التنافسية والخوارزميات', subtitle: 'ICPC, graphs, DP & algorithmic thinking.', subtitleAr: 'مسابقات ICPC، الخوارزميات وهياكل البيانات.' },
];

export const TRACKS_STORAGE_KEY = 'studysync_track_preferences_v1';

const DEFAULT_PREFS: TrackPreferences = {
  primaryTrack: 'ai_ml',
  selectedTracks: ['ai_ml', 'fullstack'],
  alertsEnabled: true,
  alertScope: 'all',
  enrolledResourceIds: ['res-ai-1'],
};

function loadTracks(): TrackPreferences {
  try {
    const raw = localStorage.getItem(TRACKS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

const tracksSlice = createSlice({
  name: 'tracks',
  initialState: loadTracks(),
  reducers: {
    updateTrackPrefs(state, action: PayloadAction<Partial<TrackPreferences>>) {
      return { ...state, ...action.payload };
    },
    setPrimaryTrack(state, action: PayloadAction<CareerTrackSlug>) {
      state.primaryTrack = action.payload;
      if (!state.selectedTracks.includes(action.payload)) {
        state.selectedTracks.push(action.payload);
      }
    },
    toggleTrackResource(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.enrolledResourceIds.includes(id)) {
        state.enrolledResourceIds = state.enrolledResourceIds.filter((x) => x !== id);
      } else {
        state.enrolledResourceIds.push(id);
      }
    },
    resetTracks() {
      return DEFAULT_PREFS;
    },
  },
});

export const {
  updateTrackPrefs,
  setPrimaryTrack,
  toggleTrackResource,
  resetTracks,
} = tracksSlice.actions;
export default tracksSlice.reducer;

