export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export type ProfileAccentColor =
  | 'vermilion'
  | 'charcoal'
  | 'forest'
  | 'cobalt'
  | 'plum'
  | 'ochre';

export type PaperTone = 'ivory' | 'archival' | 'sepia' | 'sage' | 'slate';

export type AvatarEmblem =
  | 'initials'
  | 'compass'
  | 'quill'
  | 'code'
  | 'microscope'
  | 'palette'
  | 'rocket'
  | 'book';

export type ProfileFrameStyle = 'classic' | 'stamp' | 'archival' | 'ribbon';

export type BackdropStyle = 'airplanes-notes' | 'airplanes-only' | 'notes-only' | 'minimal';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  surveyCompleted: boolean;
  headlineTag?: string;
  schoolOrFocus?: string;
  bio?: string;
  accentColor?: ProfileAccentColor;
  paperTone?: PaperTone;
  avatarIcon?: AvatarEmblem;
  frameStyle?: ProfileFrameStyle;
  backdropStyle?: BackdropStyle;
  cohortLabel?: string;
  personalMotto?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProfileCustomizationInput {
  displayName: string;
  headlineTag: string;
  schoolOrFocus: string;
  bio: string;
  accentColor: ProfileAccentColor;
  paperTone: PaperTone;
  avatarIcon: AvatarEmblem;
  frameStyle: ProfileFrameStyle;
  backdropStyle: BackdropStyle;
  cohortLabel: string;
  personalMotto: string;
}

export interface CareerSurvey {
  userId: string;
  interests: string[];
  hobbies: string[];
  subjects: string[];
  skills: string[];
  experienceLevel: string;
  dreamCareer: string;
  workPreferences: string[];
  weeklyHours: number;
  learningStyle: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CareerTaskTemplate {
  id: string;
  title: string;
  description: string;
  estimatedMinutes: number;
  isCustom?: boolean;
  isEdited?: boolean;
}

export interface CustomRoadmapTask {
  id: string;
  weekNumber: number;
  title: string;
  description: string;
  estimatedMinutes: number;
}

export interface CareerWeekTemplate {
  weekNumber: number;
  headline: string;
  objective: string;
  studyTip?: string;
  tipLabel?: string;
  tasks: CareerTaskTemplate[];
}

export type EditorialSvgMotif =
  | 'backend'
  | 'mobile'
  | 'product'
  | 'devops'
  | 'cloud'
  | 'lawpolicy'
  | 'psychology'
  | 'education';

export interface CareerSourceRecord {
  id?: string;
  careerId?: string;
  sourceName: string;
  sourceUrl: string;
  retrievedAt: string;
  publicationDate?: string | null;
  verifiedStatus: string;
  dataOrigin: 'live' | 'cached' | 'curated';
  notes?: string;
}

export interface CareerPath {
  id: string;
  title: string;
  sectionLabel: string;
  byline: string;
  imageUrl?: string;
  svgMotif?: EditorialSvgMotif;
  imageCaption: string;
  summary: string;
  overview: string;
  typicalAreas: string[];
  relevantInterests: string[];
  relevantHobbies: string[];
  relevantSubjects: string[];
  relevantWorkPreferences: string[];
  starterSkills: string[];
  skillsToExploreNext: string[];
  toolsAndTech: string[];
  learningRequirements: string;
  beginnerProjects: {
    title: string;
    description: string;
  }[];
  weeklyBlueprint: CareerWeekTemplate[];
  sources?: CareerSourceRecord[];
}

export interface CareerRecommendation {
  career: CareerPath;
  matchScore: number;
  matchedInterests: string[];
  matchedHobbies: string[];
  matchedSubjects: string[];
  matchedSkills: string[];
  matchedWorkPreferences: string[];
  dreamCareerMatch: boolean;
  reasons: string[];
}

export interface RoadmapRecord {
  userId: string;
  careerId: string;
  careerTitle: string;
  weeklyHours: number;
  completedTaskIds: string[];
  customTasks?: CustomRoadmapTask[];
  removedTaskIds?: string[];
  backendRoadmapId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SavedCareerRecord {
  userId: string;
  careerId: string;
  notes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AssistantCitation {
  title: string;
  url: string;
  sourceName?: string;
  retrievedAt?: string;
  dataOrigin?: 'live' | 'cached' | 'curated';
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: AssistantCitation[];
  usedWebSearch?: boolean;
}

export interface ResearchJobStatus {
  id: string;
  query: string;
  careerId?: string | null;
  status: 'queued' | 'running' | 'completed' | 'failed';
  resultSummary: {
    sourcesUpserted?: number;
    providers?: {
      provider: string;
      available: boolean;
      status?: string;
      reason?: string;
      count?: number;
      items?: { title?: string; sourceName: string; sourceUrl: string; dataOrigin: string }[];
    }[];
    webCitations?: AssistantCitation[];
    retrievedAt?: string;
  };
  errorMessage?: string | null;
  createdAt: string;
  completedAt?: string | null;
}
