import React, { useMemo } from 'react';
import { Group, Match } from '../types';
import { MatchRow } from './MatchRow';
import { StandingsTable } from './StandingsTable';
import { calculateGroupStandings } from '../utils/calculations';

interface GroupCardProps {
  group: Group;
  matches: Match[];
  onUpdateScore: (matchId: string, home: string, away: string) => void;
}

export const GroupCard: React.FC<GroupCardProps> = ({ group, matches, onUpdateScore }) => {
  const standings = useMemo(() => calculateGroupStandings(group, matches), [group, matches]);
  const groupMatches = matches.filter(m => m.groupId === group.id);

  return (
    <div className="flex flex-col gap-4 p-4 bg-slate-800 rounded-xl border border-slate-700 shadow-lg shadow-black/40">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          {group.name}
        </h2>
        <div className="h-1 flex-1 mx-4 bg-gradient-to-r from-slate-700 to-transparent rounded-full"></div>
      </div>

      <StandingsTable stats={standings} teams={group.teams} />
      
      <div className="mt-2 space-y-1">
        <h3 className="text-xs uppercase font-bold text-slate-500 mb-2 tracking-wider">Matches</h3>
        {groupMatches.map(match => (
          <MatchRow 
            key={match.id} 
            match={match} 
            teams={group.teams} 
            onUpdateScore={onUpdateScore} 
          />
        ))}
      </div>
    </div>
  );
};
