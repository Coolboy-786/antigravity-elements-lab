import { useState, useCallback, useMemo } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import elements, { categoryColors } from '../data/elements';
import { reactions, findReaction } from '../data/reactions';
import { useApp } from '../context/AppContext';
import { speak, getReactionNarration } from '../utils/speech';

const ITEM_TYPE = 'ELEMENT';

// Get all unique element symbols used in reactions
const reactantSymbols = [...new Set(reactions.flatMap(r => r.reactants))];
const labElements = elements.filter(el => reactantSymbols.includes(el.symbol));

function DraggableElement({ element }) {
    const catColor = categoryColors[element.category]?.bg || '#94a3b8';
    const [{ isDragging }, drag] = useDrag(() => ({
        type: ITEM_TYPE,
        item: { element },
        collect: (monitor) => ({ isDragging: monitor.isDragging() }),
    }));

    return (
        <div ref={drag} className="draggable-element glass-card-light p-2 flex flex-col items-center gap-0.5 cursor-grab active:cursor-grabbing hover:shadow-lg transition-all"
            style={{ opacity: isDragging ? 0.4 : 1 }}>
            <span className="text-lg font-bold leading-none" style={{ color: catColor }}>{element.symbol}</span>
            <span className="text-[8px] text-gray-500 leading-none truncate w-full text-center">{element.name}</span>
        </div>
    );
}

function ReactionChamber({ chamberElements, onDrop, onClear }) {
    const [{ isOver }, drop] = useDrop(() => ({
        accept: ITEM_TYPE,
        drop: (item) => onDrop(item.element),
        collect: (monitor) => ({ isOver: monitor.isOver() }),
    }));

    return (
        <div ref={drop}
            className={`reaction-chamber w-64 h-64 md:w-72 md:h-72 flex flex-col items-center justify-center gap-3 relative
        ${chamberElements.length > 0 ? 'active' : ''} ${isOver ? 'over' : ''}`}>
            {chamberElements.length === 0 ? (
                <div className="text-center">
                    <div className="text-5xl mb-3 opacity-30">🧪</div>
                    <p className="text-sm text-gray-500 font-medium">Drag elements here</p>
                    <p className="text-xs text-gray-600 mt-1">to start a reaction</p>
                </div>
            ) : (
                <>
                    <div className="flex items-center gap-1 flex-wrap justify-center px-4">
                        {chamberElements.map((el, i) => (
                            <div key={i} className="flex items-center">
                                {i > 0 && <span className="text-gray-500 mx-1 text-lg">+</span>}
                                <span className="text-2xl font-bold px-2 py-1 rounded-lg"
                                    style={{ color: categoryColors[el.category]?.bg, background: `${categoryColors[el.category]?.bg}15` }}>
                                    {el.symbol}
                                </span>
                            </div>
                        ))}
                    </div>
                    <button onClick={onClear}
                        className="text-xs text-gray-500 hover:text-gray-300 mt-2 px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 transition-all">
                        ✕ Clear
                    </button>
                </>
            )}
        </div>
    );
}

function ReactionResult({ reaction, onDismiss }) {
    const animColors = {
        flame: 'from-orange-500 to-red-600', crystal: 'from-blue-400 to-indigo-500',
        bubble: 'from-cyan-400 to-blue-500', glow: 'from-yellow-400 to-amber-500',
        fizz: 'from-green-400 to-emerald-500', flash: 'from-white to-yellow-200',
        explosion: 'from-red-500 to-orange-600',
    };
    const gradient = animColors[reaction.animationType] || 'from-purple-400 to-pink-500';

    return (
        <div className="animate-scale-in glass-card p-6 max-w-lg w-full text-center">
            <div className="relative w-36 h-36 mx-auto mb-5">
                <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${gradient} animate-pulse-slow opacity-40`} />
                <div className={`absolute inset-3 rounded-full bg-gradient-to-br ${gradient} animate-pulse-slow opacity-25`}
                    style={{ animationDelay: '0.5s' }} />
                <div className={`absolute inset-6 rounded-full bg-gradient-to-br ${gradient} animate-pulse-slow opacity-15`}
                    style={{ animationDelay: '1s' }} />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">{reaction.product}</span>
                </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-1">{reaction.name}</h3>

            {/* Chemical equation with formula styling */}
            <div className="inline-block px-4 py-2 rounded-xl bg-white/5 border border-white/10 mb-3">
                <span className="font-mono text-sm text-indigo-300">{reaction.equation}</span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed mb-5">{reaction.description}</p>

            <div className="flex gap-2 justify-center">
                <button onClick={() => speak(getReactionNarration(reaction))}
                    className="px-5 py-2.5 rounded-xl bg-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/30 transition-all hover:scale-105 active:scale-95">
                    🔊 Narrate
                </button>
                <button onClick={onDismiss}
                    className="px-5 py-2.5 rounded-xl bg-white/5 text-gray-400 text-sm font-medium hover:bg-white/10 transition-all hover:scale-105 active:scale-95">
                    🔄 Try Another
                </button>
            </div>
        </div>
    );
}

function VirtualLabInner() {
    const { dispatch } = useApp();
    const [chamberElements, setChamberElements] = useState([]);
    const [result, setResult] = useState(null);
    const [noResult, setNoResult] = useState(false);
    const [search, setSearch] = useState('');

    const displayElements = useMemo(() => {
        if (!search) return labElements;
        const q = search.toLowerCase();
        return elements.filter(el =>
            el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q)
        );
    }, [search]);

    const handleDrop = useCallback((element) => {
        setChamberElements(prev => prev.length >= 4 ? prev : [...prev, element]);
        setNoResult(false);
    }, []);

    const handleReact = () => {
        const symbols = chamberElements.map(el => el.symbol);
        const reaction = findReaction(symbols);
        if (reaction) {
            setResult(reaction);
            dispatch({ type: 'COMPLETE_REACTION', reactionId: reaction.id });
        } else {
            setNoResult(true);
        }
    };

    const handleClear = () => { setChamberElements([]); setResult(null); setNoResult(false); };

    return (
        <div className="animate-fade-in">
            <div className="text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Virtual Lab
                </h1>
                <p className="text-gray-500 text-sm mt-2">
                    Drag elements into the chamber • {reactions.length} reactions available
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Element picker */}
                <div className="glass-card p-4 w-full lg:w-72 lg:flex-shrink-0">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-gray-300">Elements</h3>
                        <span className="text-[10px] text-gray-600">{displayElements.length} available</span>
                    </div>
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search elements..."
                        className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 mb-3 outline-none focus:border-indigo-500/50 transition-colors" />
                    <div className="grid grid-cols-5 lg:grid-cols-4 gap-1.5 max-h-[450px] overflow-y-auto pr-1 scrollbar-thin">
                        {displayElements.map(el => (
                            <DraggableElement key={el.number} element={el} />
                        ))}
                    </div>
                </div>

                {/* Chamber + results */}
                <div className="flex-1 flex flex-col items-center gap-4">
                    {result ? (
                        <ReactionResult reaction={result} onDismiss={handleClear} />
                    ) : (
                        <>
                            <ReactionChamber chamberElements={chamberElements} onDrop={handleDrop} onClear={handleClear} />
                            {chamberElements.length >= 2 && (
                                <button onClick={handleReact}
                                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold text-sm hover:brightness-110 transition-all animate-slide-up shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 active:scale-95">
                                    ⚡ React!
                                </button>
                            )}
                            {noResult && (
                                <div className="text-center animate-fade-in">
                                    <p className="text-sm text-amber-400/80">No known reaction for this combination.</p>
                                    <p className="text-xs text-gray-600 mt-1">Try different elements or adjust the quantities!</p>
                                </div>
                            )}
                        </>
                    )}

                    {/* Reaction hints */}
                    {!result && chamberElements.length === 0 && (
                        <div className="glass-card-light p-4 max-w-md w-full mt-2">
                            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">💡 Try These Combinations</h4>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { r: 'Na + Cl', p: 'NaCl (Table Salt)' },
                                    { r: 'H + O', p: 'H₂O (Water)' },
                                    { r: 'Fe + O', p: 'Fe₂O₃ (Rust)' },
                                    { r: 'Mg + O', p: 'MgO (Bright Flash!)' },
                                    { r: 'C + O', p: 'CO₂ (Combustion)' },
                                    { r: 'N + H', p: 'NH₃ (Ammonia)' },
                                ].map((hint, i) => (
                                    <div key={i} className="flex items-center gap-2 text-xs p-2 rounded-lg bg-white/3">
                                        <span className="text-indigo-400 font-mono font-medium">{hint.r}</span>
                                        <span className="text-gray-600">→</span>
                                        <span className="text-gray-400">{hint.p}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function VirtualLab() {
    return (
        <DndProvider backend={HTML5Backend}>
            <VirtualLabInner />
        </DndProvider>
    );
}
