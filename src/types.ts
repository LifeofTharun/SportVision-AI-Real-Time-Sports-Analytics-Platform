export interface TimelineEvent {
  id: string;
  minute: number;
  type: "goal" | "yellow" | "red" | "sub" | "penalty" | "foul";
  team: "home" | "away";
  player: string;
  detail: string;
  isKey: boolean;
}

export interface PlayerStat {
  name: string;
  pos: string; // GK, DF, MF, FW or BAT, BOWL, AR, WK
  rating: number;
  goals: number;
  assists: number;
  passes: number;
  passAccuracy: number;
  tackles: number;
  xg: number;
  // Cricket fields
  runsScored?: number;
  ballsFaced?: number;
  foursCount?: number;
  sixesCount?: number;
  wicketsTaken?: number;
  oversBowled?: number;
  runsConceded?: number;
  economyRate?: number;
}

export interface CricketBatsman {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  sr: number;
  status: string; // "not_out" | "out" | "yet_to_bat"
  howOut?: string;
}

export interface CricketBowler {
  name: string;
  overs: string;
  maidens: number;
  runs: number;
  wickets: number;
  econ: number;
}

export interface CricketLiveDetails {
  currentInnings: "home" | "away";
  overs: number;
  ballsInOver: number; // 0-5
  runs: number;
  wickets: number;
  target?: number;
  runsNeeded?: number;
  ballsRemaining?: number;
  currentPartnership: string;
  lastFewBalls: string[]; // e.g. ["1", "4", "W", "0", "6", "wd"]
  batsmen: CricketBatsman[];
  bowlers: CricketBowler[];
  squadMembers: {
    home: string[];
    away: string[];
  };
}

export interface LiveMatch {
  id: string;
  sport?: "football" | "cricket";
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  status: "LIVE" | "UPCOMING" | "FT";
  minute: number;
  homeScore: number;
  awayScore: number;
  league: string;
  venue: string;
  referee: string;
  attendance: string;
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  xg: { home: number; away: number };
  passes: { home: number; away: number };
  passAccuracy: { home: number; away: number };
  fouls: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  corners: { home: number; away: number };
  saves: { home: number; away: number };
  timeline: TimelineEvent[];
  players: {
    home: PlayerStat[];
    away: PlayerStat[];
  };
  form: {
    home: string[];
    away: string[];
  };
  h2h: {
    homeWins: number;
    awayWins: number;
    draws: number;
  };
  // Cricket specific fields
  cricketData?: CricketLiveDetails;
}

export interface WinProbability {
  home: number;
  away: number;
  draw: number;
}

export interface GeminiPrediction {
  winProbability: WinProbability;
  tacticalInsight: string;
  keyBattle: string;
  expectedGoals: { home: number; away: number };
  teamStrengths: {
    home: string[];
    away: string[];
  };
  fantasyRecommendation: {
    captain: string;
    differentialPick: string;
    riskVerdict: string;
  };
  keyMomentChronicle: string;
  isRealAi?: boolean;
  notice?: string;
  error?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role: string;
  joinDate: string;
  status: "Active" | "Suspended";
}

export interface ActiveNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  category: "goal" | "lineup" | "injury" | "start" | "general";
}

export interface CodeDeliverable {
  title: string;
  language: string;
  filename: string;
  description: string;
  content: string;
}
