export default function Navbar({ currentPage, onNavigate }) {
    const pages = [
        { id: 'table', label: 'Periodic Table', icon: '⚛️' },
        { id: 'lab', label: 'Virtual Lab', icon: '🧪' },
        { id: 'quiz', label: 'Quiz', icon: '📝' },
        { id: 'achievements', label: 'Achievements', icon: '🏆' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-40 glass-card border-b border-white/5 rounded-none">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg">
                        ⚛️
                    </div>
                    <div>
                        <h1 className="text-sm font-bold text-white leading-none">Antigravity</h1>
                        <p className="text-[10px] text-indigo-400 font-medium">Elements Lab</p>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-1">
                    {pages.map(page => (
                        <button
                            key={page.id}
                            onClick={() => onNavigate(page.id)}
                            className={`nav-link flex items-center gap-2 text-sm ${currentPage === page.id ? 'active' : ''}`}
                        >
                            <span className="text-base">{page.icon}</span>
                            <span className="hidden md:inline">{page.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
}
