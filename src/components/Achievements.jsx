import { useApp } from '../context/AppContext';

export default function Achievements() {
    const { state } = useApp();
    const { achievements, viewedElements, completedReactions, quizScores, totalScore } = state;
    const unlocked = achievements.filter(a => a.unlocked).length;

    return (
        <div className="animate-fade-in max-w-3xl mx-auto">
            <div className="text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                    Achievements
                </h1>
                <p className="text-gray-500 text-sm mt-2">Track your progress and unlock badges</p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                <StatCard value={viewedElements.length} label="Elements Viewed" icon="🔬" />
                <StatCard value={completedReactions.length} label="Reactions Done" icon="⚗️" />
                <StatCard value={quizScores.length} label="Quizzes Taken" icon="📝" />
                <StatCard value={totalScore} label="Total Score" icon="⭐" />
            </div>

            {/* Progress bar */}
            <div className="glass-card p-4 mb-6">
                <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Achievement Progress</span>
                    <span className="text-amber-400 font-semibold">{unlocked}/{achievements.length}</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-700"
                        style={{ width: `${(unlocked / achievements.length) * 100}%` }} />
                </div>
            </div>

            {/* Badges grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {achievements.map(ach => (
                    <div key={ach.id} className={`achievement-badge flex items-center gap-4 ${ach.unlocked ? 'unlocked' : 'opacity-50'}`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl
              ${ach.unlocked ? 'bg-amber-500/20' : 'bg-white/5 grayscale'}`}>
                            {ach.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className={`text-sm font-semibold ${ach.unlocked ? 'text-white' : 'text-gray-500'}`}>
                                {ach.name}
                            </h4>
                            <p className="text-xs text-gray-500 mt-0.5">{ach.desc}</p>
                        </div>
                        {ach.unlocked && (
                            <span className="text-green-400 text-lg flex-shrink-0">✓</span>
                        )}
                    </div>
                ))}
            </div>

            {/* Leaderboard */}
            {quizScores.length > 0 && (
                <div className="mt-8">
                    <h2 className="text-lg font-bold text-white mb-4">📊 Quiz History</h2>
                    <div className="glass-card overflow-hidden">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-white/5">
                                    <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">#</th>
                                    <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">Score</th>
                                    <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {quizScores.slice(-10).reverse().map((entry, i) => (
                                    <tr key={i} className="border-b border-white/3 hover:bg-white/3">
                                        <td className="px-4 py-2.5 text-gray-400">{i + 1}</td>
                                        <td className="px-4 py-2.5">
                                            <span className={entry.score >= entry.total * 0.8 ? 'text-green-400' : entry.score >= entry.total * 0.5 ? 'text-amber-400' : 'text-red-400'}>
                                                {entry.score}/{entry.total}
                                            </span>
                                        </td>
                                        <td className="px-4 py-2.5 text-gray-500">{new Date(entry.date).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

function StatCard({ value, label, icon }) {
    return (
        <div className="glass-card-light p-4 text-center">
            <div className="text-xl mb-1">{icon}</div>
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-[10px] text-gray-500 mt-0.5">{label}</div>
        </div>
    );
}
