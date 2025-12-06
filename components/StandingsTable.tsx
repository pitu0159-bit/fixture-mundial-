import React from 'react';
import { TeamStats, Team } from '../types';

interface StandingsTableProps {
  stats: TeamStats[];
  teams: Team[];
}

export const StandingsTable: React.FC<StandingsTableProps> = ({ stats, teams }) => {
  const getTeamName = (id: string) => teams.find(t => t.id === id)?.name || id;

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 bg-slate-800/50">
      <table className="w-full text-sm text-left text-slate-300">
        <thead className="text-xs uppercase bg-slate-900 text-slate-400">
          <tr>
            <th scope="col" className="px-3 py-2">Pos</th>
            <th scope="col" className="px-3 py-2 w-full">Team</th>
            <th scope="col" className="px-2 py-2 text-center">P</th>
            <th scope="col" className="px-2 py-2 text-center">W</th>
            <th scope="col" className="px-2 py-2 text-center">D</th>
            <th scope="col" className="px-2 py-2 text-center">L</th>
            <th scope="col" className="px-2 py-2 text-center hidden sm:table-cell">GF</th>
            <th scope="col" className="px-2 py-2 text-center hidden sm:table-cell">GA</th>
            <th scope="col" className="px-2 py-2 text-center">GD</th>
            <th scope="col" className="px-3 py-2 text-center font-bold text-white">Pts</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((stat, index) => (
            <tr key={stat.teamId} className="border-b border-slate-700 last:border-0 hover:bg-slate-700/30 transition-colors">
              <td className="px-3 py-2 font-medium">{index + 1}</td>
              <td className="px-3 py-2 font-semibold text-white whitespace-nowrap">
                {getTeamName(stat.teamId)}
              </td>
              <td className="px-2 py-2 text-center">{stat.played}</td>
              <td className="px-2 py-2 text-center text-emerald-400">{stat.won}</td>
              <td className="px-2 py-2 text-center text-slate-400">{stat.drawn}</td>
              <td className="px-2 py-2 text-center text-rose-400">{stat.lost}</td>
              <td className="px-2 py-2 text-center hidden sm:table-cell">{stat.gf}</td>
              <td className="px-2 py-2 text-center hidden sm:table-cell">{stat.ga}</td>
              <td className="px-2 py-2 text-center">{stat.gd > 0 ? `+${stat.gd}` : stat.gd}</td>
              <td className="px-3 py-2 text-center font-bold text-white bg-slate-700/20">{stat.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
