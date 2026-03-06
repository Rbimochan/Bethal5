import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Today } from './screens/Today';
import { Planner } from './screens/Planner';
import { History } from './screens/History';
import { Analytics } from './screens/Analytics';
import { Courses } from './screens/Courses';
import { Books } from './screens/Books';
import { Projects } from './screens/Projects';
import { Settings } from './screens/Settings';

function App() {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-y-auto w-full relative">
            <Routes>
              <Route path="/" element={<Today />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/history" element={<History />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/books" element={<Books />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
