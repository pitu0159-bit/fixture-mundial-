import { Match, TeamStats, Group } from '../types';

export const calculateGroupStandings = (group: Group, matches: Match[]): TeamStats[] => {
  const stats: Record<string, TeamStats> = {};

  // Initialize stats
  group.teams.forEach(team => {
    stats[team.id] = {
      teamId: team.id,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      points: 0
    };
  });

  const groupMatches = matches.filter(m => m.groupId === group.id);

  groupMatches.forEach(match => {
    if (match.homeScore !== '' && match.awayScore !== '') {
      const hScore = Number(match.homeScore);
      const aScore = Number(match.awayScore);

      // Update Played
      if (stats[match.homeTeamId]) stats[match.homeTeamId].played += 1;
      if (stats[match.awayTeamId]) stats[match.awayTeamId].played += 1;

      // Update GF/GA
      if (stats[match.homeTeamId]) {
        stats[match.homeTeamId].gf += hScore;
        stats[match.homeTeamId].ga += aScore;
      }
      if (stats[match.awayTeamId]) {
        stats[match.awayTeamId].gf += aScore;
        stats[match.awayTeamId].ga += hScore;
      }

      // Update Results
      if (hScore > aScore) {
        if (stats[match.homeTeamId]) {
          stats[match.homeTeamId].won += 1;
          stats[match.homeTeamId].points += 3;
        }
        if (stats[match.awayTeamId]) {
          stats[match.awayTeamId].lost += 1;
        }
      } else if (aScore > hScore) {
        if (stats[match.awayTeamId]) {
          stats[match.awayTeamId].won += 1;
          stats[match.awayTeamId].points += 3;
        }
        if (stats[match.homeTeamId]) {
          stats[match.homeTeamId].lost += 1;
        }
      } else {
        if (stats[match.homeTeamId]) {
          stats[match.homeTeamId].drawn += 1;
          stats[match.homeTeamId].points += 1;
        }
        if (stats[match.awayTeamId]) {
          stats[match.awayTeamId].drawn += 1;
          stats[match.awayTeamId].points += 1;
        }
      }
    }
  });

  // Calculate GD and sort
  return Object.values(stats)
    .map(s => ({ ...s, gd: s.gf - s.ga }))
    .sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.gd !== a.gd) return b.gd - a.gd;
      return b.gf - a.gf;
    });
};
