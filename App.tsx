import React, { useState, useEffect } from 'react';
import { Trophy, RefreshCcw, Camera } from 'lucide-react';
import { Group, Match } from './types';
import { INITIAL_GROUPS, INITIAL_MATCHES } from './constants';
import { GroupCard } from './components/GroupCard';
import { ImageUploader } from './components/ImageUploader';

// Simple match generator for new parsed groups
const generateMatchesForParsedGroups = (groups: Group[]): Match[] => {
  let allMatches: Match[] = [];
  groups.forEach(group => {
    const teams = group.teams;
    const pairings = [
      [0, 1], [2, 3], // R1
      [0, 2], [1, 3], // R2
      [3, 0], [1, 2]  // R3
    ];
    
    let matchCounter = 1;
    pairings.forEach((pair) => {
      // Safety check if group has fewer than 4 teams
      if (teams[pair[0]] && teams[pair[1]]) {
        allMatches.push({
          id: `${group.id}_m${matchCounter++}_${Date.now()}`, // Unique ID
          groupId: group.id,
          homeTeamId: teams[pair[0]].id,
          awayTeamId: teams[pair[1]].id,
          homeScore: '',
          awayScore: '',
          isFinished: false,
        });
      }
    });
  });
  return allMatches;
};

const App: React.FC = () => {
  const [groups, setGroups] = useState<Group[]>(INITIAL_GROUPS);
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | string>('all');

  // Load from local storage on mount (optional persistence)
  useEffect(() => {
    const savedMatches = localStorage.getItem('wc26_matches');
    if (savedMatches) {
      setMatches(JSON.parse(savedMatches));
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('wc26_matches', JSON.stringify(matches));
  }, [matches]);

  const handleUpdateScore = (matchId: string, home: string, away: string) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        return {
          ...m,
          homeScore: home === '' ? '' : parseInt(home),
          awayScore: away === '' ? '' : parseInt(away),
          isFinished: home !== '' && away !== ''
        };
      }
      return m;
    }));
  };

  const handleGroupsParsed = (newGroups: Group[]) => {
    setGroups(newGroups);
    setMatches(generateMatchesForParsedGroups(newGroups));
    localStorage.removeItem('wc26_matches'); // Reset stored matches
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all scores?")) {
      setMatches(prev => prev.map(m => ({ ...m, homeScore: '', awayScore: '', isFinished: false })));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg shadow-lg shadow-cyan-500/20">
              <Trophy className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-none">
                World Cup <span className="text-cyan-400">26</span> Fixture
              </h1>
              <span className="text-xs text-slate-400 font-medium">Official Draw Simulator</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={handleReset}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-all"
              title="Reset Scores"
            >
              <RefreshCcw size={20} />
            </button>
            <button 
              onClick={() => setIsUploaderOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 rounded-lg transition-all"
            >
              <Camera size={16} />
              <span className="hidden sm:inline">Scan Fixture</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs (Mobile scrollable) */}
        <div className="border-b border-slate-800 bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 overflow-x-auto hide-scrollbar">
            <div className="flex gap-4 sm:gap-6 py-3 min-w-max">
              <button
                onClick={() => setActiveTab('all')}
                className={`text-sm font-bold transition-colors relative ${
                  activeTab === 'all' ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                ALL GROUPS
                {activeTab === 'all' && <div className="absolute -bottom-3 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>}
              </button>
              {groups.map(g => (
                <button
                  key={g.id}
                  onClick={() => setActiveTab(g.id)}
                  className={`text-sm font-bold transition-colors relative ${
                    activeTab === g.id ? 'text-cyan-400' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  GROUP {g.id}
                  {activeTab === g.id && <div className="absolute -bottom-3 left-0 right-0 h-0.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {groups
            .filter(g => activeTab === 'all' || g.id === activeTab)
            .map(group => (
              <GroupCard 
                key={group.id} 
                group={group} 
                matches={matches} 
                onUpdateScore={handleUpdateScore} 
              />
            ))
          }
        </div>
      </main>

      <ImageUploader 
        isOpen={isUploaderOpen} 
        onClose={() => setIsUploaderOpen(false)} 
        onGroupsParsed={handleGroupsParsed}
      />
    </div>
  );
};

export default App;
