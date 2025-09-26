export type CompetitionLevel = 'Low' | 'Medium' | 'High';

export interface Competition {
  level: CompetitionLevel;
  index: number; // A value from 0-100
}

export interface KeywordPlan {
  keyword: string;
  avgMonthlySearches: string;
  competition: Competition;
  lowBid: number;
  highBid: number;
}

export interface KeywordPlannerResult {
  providedKeywords: KeywordPlan[];
  keywordIdeas: KeywordPlan[];
}

export interface UserProfile {
  name: string;
  picture: string;
}

export interface AuthState {
  profile: UserProfile;
  accessToken: string;
}
