import { Group, Match, Team } from './types';

// Helper to create initial matches for a group (Round Robin)
const createMatchesForGroup = (group: Group): Match[] => {
  const matches: Match[] = [];
  const teams = group.teams;
  let matchIdCounter = 1;

  // Simple round robin logic for 4 teams:
  // Matchday 1: 1v2, 3v4
  // Matchday 2: 1v3, 2v4
  // Matchday 3: 4v1, 2v3
  
  const pairings = [
    [0, 1], [2, 3], // Round 1
    [0, 2], [1, 3], // Round 2
    [3, 0], [1, 2]  // Round 3
  ];

  pairings.forEach((pair, idx) => {
    matches.push({
      id: `${group.id}_m${matchIdCounter++}`,
      groupId: group.id,
      homeTeamId: teams[pair[0]].id,
      awayTeamId: teams[pair[1]].id,
      homeScore: '',
      awayScore: '',
      isFinished: false,
    });
  });

  return matches;
};

// Data transcribed from the user's image
const RAW_GROUPS = [
  {
    id: 'A',
    teams: ['Mexico', 'South Africa', 'Korea Republic', 'Winner Play-off D']
  },
  {
    id: 'B',
    teams: ['Canada', 'Winner Play-off A', 'Qatar', 'Switzerland']
  },
  {
    id: 'C',
    teams: ['Brazil', 'Morocco', 'Haiti', 'Scotland']
  },
  {
    id: 'D',
    teams: ['USA', 'Paraguay', 'Australia', 'Winner Play-off C']
  },
  {
    id: 'E',
    teams: ['Germany', 'Curaçao', 'Côte d\'Ivoire', 'Ecuador']
  },
  {
    id: 'F',
    teams: ['Netherlands', 'Japan', 'Winner Play-off B', 'Tunisia']
  },
  {
    id: 'G',
    teams: ['Belgium', 'Egypt', 'IR Iran', 'New Zealand']
  },
  {
    id: 'H',
    teams: ['Spain', 'Cabo Verde', 'Saudi Arabia', 'Uruguay']
  },
  {
    id: 'I',
    teams: ['France', 'Senegal', 'Winner Play-off 2', 'Norway']
  },
  {
    id: 'J',
    teams: ['Argentina', 'Algeria', 'Austria', 'Jordan']
  },
  {
    id: 'K',
    teams: ['Portugal', 'Winner Play-off 1', 'Uzbekistan', 'Colombia']
  },
  {
    id: 'L',
    teams: ['England', 'Croatia', 'Ghana', 'Panama']
  }
];

export const INITIAL_GROUPS: Group[] = RAW_GROUPS.map(g => ({
  id: g.id,
  name: `Group ${g.id}`,
  teams: g.teams.map(t => ({ id: t, name: t }))
}));

export const INITIAL_MATCHES: Match[] = INITIAL_GROUPS.flatMap(g => createMatchesForGroup(g));
