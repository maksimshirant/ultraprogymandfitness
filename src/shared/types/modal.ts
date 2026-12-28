export type GroupSession = { day: string; time: string; trainer: string };

export interface OpenModalRequest {
  topic?: string;
  membershipId?: number;
  trainer?: string;
  groupDirection?: string;
  groupSession?: GroupSession;
  groupRecommendation?: boolean;
}

export type OpenModalHandler = (request?: OpenModalRequest) => void;
