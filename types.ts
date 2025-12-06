export interface Team {
  id: string;
  name: string;
  flag?: string; // Optional emoji or code
}

export interface Group {
  id: string;
  name: string;
  teams: Team[];
}

export interface Match {
  id: string;
  groupId: string;
  homeTeamId: string;
  awayTeamId: string;
  homeScore: number | '';
  awayScore: number | '';
  isFinished: boolean;
}

export interface TeamStats {
  teamId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number; // Goals For
  ga: number; // Goals Against
  gd: number; // Goal Difference
  points: number;
}

export type TournamentData = {
  groups: Group[];
  matches: Match[];
};
