import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { categoryColors } from '../data/elements';
import { speak, stopSpeech, getElementNarration } from '../utils/speech';

export default function ElementModal({ element, onClose }) {
    const { dispatch } = useApp();
    const [speaking, setSpeaking] = useState(false);
    const [activeTab, setActiveTab] = useState('info');
    const catColor = categoryColors[element.category]?.bg || '#94a3b8';
    const catLabel = categoryColors[element.category]?.label || 'Unknown';

    useEffect(() => {
        dispatch({ type: 'VIEW_ELEMENT', number: element.number });
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleKey);
        return () => { window.removeEventListener('keydown', handleKey); stopSpeech(); };
    }, []);

    const handleNarrate = () => {
        if (speaking) { stopSpeech(); setSpeaking(false); return; }
        speak(getElementNarration(element), { onEnd: () => setSpeaking(false), onError: () => setSpeaking(false) });
        setSpeaking(true);
        dispatch({ type: 'INCREMENT_NARRATION' });
    };

    const tabs = [
        { id: 'info', icon: '📋', label: 'Details' },
        { id: 'visual', icon: '🌍', label: 'Global Use' },
        { id: 'discoverer', icon: '👤', label: 'Discoverer' },
    ];

    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal-content p-0">
                {/* Header with large animated background */}
                <div className="relative p-6 pb-4 overflow-hidden">
                    {/* Animated background orbs */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full animate-pulse-slow opacity-20"
                            style={{ background: `radial-gradient(circle, ${catColor}, transparent 70%)` }} />
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full animate-float opacity-15"
                            style={{ background: `radial-gradient(circle, ${catColor}, transparent 70%)` }} />
                    </div>

                    <div className="relative flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl font-bold relative z-10"
                                    style={{
                                        background: `${catColor}20`, color: catColor, border: `2px solid ${catColor}40`,
                                        boxShadow: `0 0 30px ${catColor}30`
                                    }}>
                                    {element.symbol}
                                </div>
                                {/* Orbiting electron ring */}
                                <div className="absolute inset-[-8px] rounded-full border border-dashed animate-spin-slow opacity-30"
                                    style={{ borderColor: catColor }} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white">{element.name}</h2>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                        style={{ background: `${catColor}25`, color: catColor }}>{catLabel}</span>
                                    <span className="text-xs text-gray-500">#{element.number}</span>
                                </div>
                                <p className="text-[11px] text-gray-500 mt-1">{element.discoveryYear === 'Ancient' ? 'Known since antiquity' : `Discovered ${element.discoveryYear}`}</p>
                            </div>
                        </div>
                        <button onClick={onClose}
                            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors relative z-10">
                            ✕
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 px-6 border-b border-white/5">
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-all
                ${activeTab === tab.id ? 'text-white bg-white/5 border-b-2' : 'text-gray-500 hover:text-gray-300'}`}
                            style={activeTab === tab.id ? { borderColor: catColor } : {}}>
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                    {activeTab === 'info' && (
                        <>
                            <div className="grid grid-cols-2 gap-3">
                                <InfoCard label="Atomic Weight" value={element.atomicWeight} color={catColor} />
                                <InfoCard label="Electron Config" value={element.electronConfig} color={catColor} mono />
                                <InfoCard label="Category" value={catLabel} color={catColor} />
                                <InfoCard label="Atomic Number" value={element.number} color={catColor} />
                            </div>
                            <GlassSection title="About" text={element.description} />
                            <GlassSection title="Uses" text={element.uses} />
                        </>
                    )}

                    {activeTab === 'visual' && (
                        <div className="space-y-4 animate-fade-in">
                            {/* Globe icon + global use */}
                            <div className="relative rounded-2xl overflow-hidden p-6"
                                style={{ background: `linear-gradient(135deg, ${catColor}12, ${catColor}04)`, border: `1px solid ${catColor}20` }}>
                                {/* Orbiting elements animation */}
                                <div className="flex justify-center mb-4">
                                    <div className="relative w-32 h-32">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-5xl">🌍</span>
                                        </div>
                                        {/* Orbiting symbol */}
                                        <div className="absolute inset-[-16px] animate-spin-slow">
                                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                                                style={{ background: `${catColor}30`, color: catColor, border: `1px solid ${catColor}40` }}>
                                                {element.symbol}
                                            </div>
                                        </div>
                                        {/* Second orbit */}
                                        <div className="absolute inset-[-24px] animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '12s' }}>
                                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-6 h-6 rounded-full opacity-40"
                                                style={{ background: catColor }} />
                                        </div>
                                    </div>
                                </div>

                                <h3 className="text-center text-lg font-bold text-white mb-2">Global Applications</h3>
                                <p className="text-sm text-gray-300 leading-relaxed text-center">
                                    {element.globalUse}
                                </p>
                            </div>

                            {/* Fun visual element card */}
                            <div className="grid grid-cols-3 gap-3">
                                <MiniStat icon="⚛️" label="Protons" value={element.number} color={catColor} />
                                <MiniStat icon="⚡" label="Config" value={element.electronConfig.split(' ').pop()} color={catColor} />
                                <MiniStat icon="⚖️" label="Weight" value={element.atomicWeight} color={catColor} />
                            </div>
                        </div>
                    )}

                    {activeTab === 'discoverer' && (
                        <div className="space-y-4 animate-fade-in">
                            {/* Discoverer card */}
                            <div className="relative rounded-2xl overflow-hidden p-6 text-center"
                                style={{ background: `linear-gradient(135deg, ${catColor}10, transparent)`, border: `1px solid ${catColor}15` }}>
                                {/* Avatar placeholder */}
                                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl"
                                    style={{ background: `${catColor}20`, border: `2px solid ${catColor}30` }}>
                                    👤
                                </div>
                                <h3 className="text-lg font-bold text-white">{element.discoverer}</h3>
                                <p className="text-sm mt-1" style={{ color: catColor }}>
                                    {element.discoveryYear === 'Ancient' ? 'Known since antiquity' : `Discovered in ${element.discoveryYear}`}
                                </p>

                                <div className="mt-4 pt-4 border-t border-white/5">
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        {element.discoveryYear === 'Ancient'
                                            ? `${element.name} has been known to humanity since ancient times, predating modern scientific discovery. It was one of the first elements recognized by early civilizations.`
                                            : `${element.discoverer} ${element.discoveryYear < 1800 ? 'identified' : 'discovered'} ${element.name} in ${element.discoveryYear}. ${getDiscoveryContext(element)}`
                                        }
                                    </p>
                                </div>
                            </div>

                            {/* Timeline marker */}
                            <div className="glass-card-light p-4">
                                <div className="flex items-center gap-3">
                                    <div className="text-lg">📅</div>
                                    <div>
                                        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Discovery Timeline</div>
                                        <div className="text-sm text-gray-300 mt-0.5">
                                            {element.discoveryYear === 'Ancient'
                                                ? 'Predates recorded scientific history'
                                                : `Year ${element.discoveryYear} — ${getEraLabel(parseInt(element.discoveryYear))}`
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Narration button */}
                    <button onClick={handleNarrate}
                        className="w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                        style={{
                            background: `${catColor}20`, color: catColor, border: `1px solid ${catColor}30`,
                            boxShadow: `0 4px 20px ${catColor}15`
                        }}>
                        {speaking ? '⏹ Stop Narration' : '🔊 Play Audio Narration'}
                    </button>
                </div>
            </div>
        </div>
    );
}

function InfoCard({ label, value, color, mono }) {
    return (
        <div className="glass-card-light p-3 hover:bg-white/[0.06] transition-colors">
            <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">{label}</div>
            <div className={`text-sm mt-1 font-semibold ${mono ? 'font-mono text-xs' : ''}`} style={{ color }}>{value}</div>
        </div>
    );
}

function GlassSection({ title, text }) {
    return (
        <div className="glass-card-light p-4">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{title}</h4>
            <p className="text-sm text-gray-300 leading-relaxed">{text}</p>
        </div>
    );
}

function MiniStat({ icon, label, value, color }) {
    return (
        <div className="glass-card-light p-3 text-center">
            <div className="text-lg mb-1">{icon}</div>
            <div className="text-xs font-bold truncate" style={{ color }}>{value}</div>
            <div className="text-[9px] text-gray-500 mt-0.5">{label}</div>
        </div>
    );
}

function getDiscoveryContext(el) {
    const year = parseInt(el.discoveryYear);
    if (year < 1700) return 'This was during the early days of alchemy and proto-chemistry.';
    if (year < 1800) return 'This was during the Age of Enlightenment, when modern chemistry was being established.';
    if (year < 1900) return 'This was during the golden age of element discovery in the 19th century.';
    if (year < 1950) return 'This was during the era of nuclear physics and particle accelerator discoveries.';
    return 'This was discovered through modern nuclear physics and particle accelerator experiments.';
}

function getEraLabel(year) {
    if (year < 1700) return 'Early Chemistry Era';
    if (year < 1800) return 'Age of Enlightenment';
    if (year < 1850) return 'Industrial Revolution';
    if (year < 1900) return 'Golden Age of Discovery';
    if (year < 1950) return 'Nuclear Physics Era';
    if (year < 2000) return 'Modern Accelerator Era';
    return 'Contemporary Physics';
}
