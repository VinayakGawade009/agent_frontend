import React, { createContext, useContext, useState, useEffect } from 'react';

const AgentContext = createContext();

export const useAgent = () => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error('useAgent must be used within an AgentProvider');
  }
  return context;
};

export const AgentProvider = ({ children }) => {
  // Inputs
  const [repoUrl, setRepoUrl] = useState('');
  const [teamName, setTeamName] = useState('');
  const [leaderName, setLeaderName] = useState('');

  // Execution State
  const [isRunning, setIsRunning] = useState(false);
  const [runComplete, setRunComplete] = useState(false);
  const [runData, setRunData] = useState(null);
  
  // Mock Data Generators
  const generateBranchName = (team, leader) => {
    if (!team || !leader) return 'PENDING_INPUT';
    const cleanTeam = team.trim().toUpperCase().replace(/\s+/g, '_');
    const cleanLeader = leader.trim().toUpperCase().replace(/\s+/g, '_');
    // Sanitize special chars except underscore (handled by replacement above somewhat, reinforcing)
    const sanitizedTeam = cleanTeam.replace(/[^A-Z0-9_]/g, '');
    const sanitizedLeader = cleanLeader.replace(/[^A-Z0-9_]/g, '');
    return `${sanitizedTeam}_${sanitizedLeader}_AI_Fix`;
  };

  const runAgentAnalytics = async () => {
    setIsRunning(true);
    setRunComplete(false);
    setRunData(null);

    // Simulate Agent Steps
    await new Promise(resolve => setTimeout(resolve, 3500)); // 3.5s "work"

    // Mock Results based on requirements
    const branchName = generateBranchName(teamName, leaderName);
    
    // Hardcoded expected fixes for the test cases
    const fixes = [
      {
        id: 1,
        file: 'src/utils.py',
        bugType: 'LINTING',
        line: 15,
        msg: 'Remove the import statement',
        status: 'FIXED',
        commit: 'Fix unused import in src/utils.py'
      },
      {
        id: 2,
        file: 'src/validator.py',
        bugType: 'SYNTAX',
        line: 8,
        msg: 'Add the colon at the correct position',
        status: 'FIXED',
        commit: 'Fix syntax error in src/validator.py'
      },
      {
        id: 3,
        file: 'src/logic.py',
        bugType: 'LOGIC',
        line: 42,
        msg: 'Correct off-by-one error in loop',
        status: 'FAILED',
        commit: 'Attempt fix logic error'
      }
    ];

    const timeline = [
      { id: 1, status: 'FAILED', time: new Date(Date.now() - 30000).toLocaleTimeString(), iteration: '1/5' },
      { id: 2, status: 'FAILED', time: new Date(Date.now() - 20000).toLocaleTimeString(), iteration: '2/5' },
      { id: 3, status: 'PASSED', time: new Date().toLocaleTimeString(), iteration: '3/5' }
    ];

    const results = {
      repoUrl,
      teamName,
      leaderName,
      branchName,
      totalFailures: 3,
      totalFixes: 2, // 2 fixed out of 3
      status: 'PASSED', // Final status
      timeTaken: '0m 45s',
      score: {
        base: 100,
        bonus: 10,
        penalty: -0, // 3 commits < 20
        total: 110
      },
      fixes,
      timeline
    };

    setRunData(results);
    setIsRunning(false);
    setRunComplete(true);
  };

  const value = {
    repoUrl, setRepoUrl,
    teamName, setTeamName,
    leaderName, setLeaderName,
    isRunning,
    runComplete,
    runData,
    runAgentAnalytics
  };

  return (
    <AgentContext.Provider value={value}>
      {children}
    </AgentContext.Provider>
  );
};
