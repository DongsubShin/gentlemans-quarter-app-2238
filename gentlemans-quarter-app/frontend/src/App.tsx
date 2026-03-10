import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="min-h-screen bg-accent">
      <Routes>
        <Route path="/" element={
          <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-4xl font-bold text-secondary mb-4">
              The Gentleman's Quarter
            </h1>
            <p className="text-lg text-gray-600">
              Scaffolding complete. Ready for Phase 2.
            </p>
            <div className="mt-8 p-4 bg-white rounded-lg shadow-md border-l-4 border-primary">
              <h2 className="font-semibold">Active Features:</h2>
              <ul className="list-disc list-inside mt-2 text-sm">
                <li>Booking System</li>
                <li>Walk-in Queue</li>
                <li>Loyalty Program</li>
                <li>Analytics</li>
              </ul>
            </div>
          </div>
        } />
      </Routes>
    </div>
  );
}

export default App;