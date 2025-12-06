import React from 'react';
import { Match, Team } from '../types';

interface MatchRowProps {
  match: Match;
  teams: Team[];
  onUpdateScore: (matchId: string, home: string, away: string) => void;
}

export const MatchRow: React.FC<MatchRowProps> = ({ match, teams, onUpdateScore }) => {
  const homeTeam = teams.find(t => t.id === match.homeTeamId);
  const awayTeam = teams.find(t => t.id === match.awayTeamId);

  const handleHomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateScore(match.id, e.target.value, match.awayScore.toString());
  };

  const handleAwayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateScore(match.id, match.homeScore.toString(), e.target.value);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between py-2 border-b border-slate-700/50 last:border-0 gap-2">
      <div className="flex-1 flex justify-end items-center gap-2 text-right w-full sm:w-auto">
        <span className="text-sm font-medium truncate max-w-[120px] sm:max-w-[150px]" title={homeTeam?.name}>
          {homeTeam?.name}
        </span>
      </div>

      <div className="flex items-center gap-2 bg-slate-900 px-3 py-1 rounded-full border border-slate-700 shadow-inner">
        <input
          type="number"
          min="0"
          value={match.homeScore}
          onChange={handleHomeChange}
          placeholder="-"
          className="w-10 h-8 text-center bg-transparent text-white font-bold outline-none focus:text-cyan-400 placeholder-slate-600 appearance-none"
        />
        <span className="text-slate-500 text-xs font-bold">VS</span>
        <input
          type="number"
          min="0"
          value={match.awayScore}
          onChange={handleAwayChange}
          placeholder="-"
          className="w-10 h-8 text-center bg-transparent text-white font-bold outline-none focus:text-cyan-400 placeholder-slate-600 appearance-none"
        />
      </div>

      <div className="flex-1 flex justify-start items-center gap-2 w-full sm:w-auto">
        <span className="text-sm font-medium truncate max-w-[120px] sm:max-w-[150px]" title={awayTeam?.name}>
          {awayTeam?.name}
        </span>
      </div>
    </div>
  );
};
