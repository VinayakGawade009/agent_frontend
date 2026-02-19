import React from 'react';
import { AgentProvider } from './context/AgentContext';
import Layout from './components/Layout';
import InputSection from './components/InputSection';
import RunSummary from './components/RunSummary';
import ScoreBreakdown from './components/ScoreBreakdown';
import FixesTable from './components/FixesTable';
import Timeline from './components/Timeline';

function App() {
  return (
    <AgentProvider>
      <Layout>
        <InputSection />
        <RunSummary />
        <ScoreBreakdown />
        <FixesTable />
        <Timeline />
      </Layout>
    </AgentProvider>
  );
}

export default App;
