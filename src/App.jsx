import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import PeriodicTable from './components/PeriodicTable';
import VirtualLab from './components/VirtualLab';
import Quiz from './components/Quiz';
import Achievements from './components/Achievements';

function AppContent() {
    const [page, setPage] = useState('table');

    return (
        <div className="min-h-screen bg-navy-900 bg-grid relative">
            {/* Ambient glow effects */}
            <div className="ambient-glow bg-indigo-600" style={{ top: '-200px', right: '-100px' }} />
            <div className="ambient-glow bg-purple-600" style={{ bottom: '-200px', left: '-100px' }} />

            <Navbar currentPage={page} onNavigate={setPage} />

            <main className="relative z-10 max-w-7xl mx-auto px-4 pt-24 pb-12">
                {page === 'table' && <PeriodicTable />}
                {page === 'lab' && <VirtualLab />}
                {page === 'quiz' && <Quiz />}
                {page === 'achievements' && <Achievements />}
            </main>
        </div>
    );
}

export default function App() {
    return (
        <AppProvider>
            <AppContent />
        </AppProvider>
    );
}
