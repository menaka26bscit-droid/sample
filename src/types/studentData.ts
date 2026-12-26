import type { ActivityEntry } from '../components/ActivitiesView';
import type { DocumentRecord } from '../components/DocumentsView';
import type {
  BenefitApplication,
  QuizProgress,
  RegisteredAccount,
  StudentProfile,
} from './benefits';

export interface StudentData {
  profile: StudentProfile;
  registeredAccount: RegisteredAccount | null;
  savedBenefitIds: string[];
  savedGuideIds: string[];
  knownBenefitIds: string[];
  readNotificationIds: string[];
  applications: BenefitApplication[];
  documents: Record<string, DocumentRecord>;
  activities: ActivityEntry[];
  quizProgress: QuizProgress;
}
