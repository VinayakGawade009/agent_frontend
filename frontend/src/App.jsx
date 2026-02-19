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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Control Panel (3 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <InputSection />
            <RunSummary />
            <ScoreBreakdown />
          </div>

          {/* Right Column: Monitoring Workspace (9 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <Timeline />
            <FixesTable />
          </div>
        </div>
      </Layout>
    </AgentProvider>
  );
}

export default App;
