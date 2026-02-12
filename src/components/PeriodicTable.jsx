import { useState } from 'react';
import elements, { categoryColors } from '../data/elements';
import ElementTile from './ElementTile';
import ElementModal from './ElementModal';

const CATEGORY_ORDER = [
    'nonmetal', 'noble-gas', 'alkali-metal', 'alkaline-earth-metal',
    'metalloid', 'halogen', 'transition-metal', 'post-transition-metal',
    'lanthanide', 'actinide', 'unknown'
];

export default function PeriodicTable() {
    const [selectedElement, setSelectedElement] = useState(null);
    const [filter, setFilter] = useState(null);

    const filtered = filter
        ? elements.filter(el => el.category === filter)
        : elements;

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div className="text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Periodic Table
                </h1>
                <p className="text-gray-500 text-sm mt-2">Click any element to explore its properties</p>
            </div>

            {/* Category legend */}
            <div className="flex flex-wrap justify-center gap-2 mb-6">
                <button
                    onClick={() => setFilter(null)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all
            ${!filter ? 'bg-white/10 text-white' : 'bg-white/3 text-gray-500 hover:text-gray-300'}`}>
                    All
                </button>
                {CATEGORY_ORDER.map(cat => (
                    <button key={cat} onClick={() => setFilter(filter === cat ? null : cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5
              ${filter === cat ? 'bg-white/10 text-white' : 'bg-white/3 text-gray-500 hover:text-gray-300'}`}>
                        <span className="w-2 h-2 rounded-full" style={{ background: categoryColors[cat]?.bg }} />
                        {categoryColors[cat]?.label}
                    </button>
                ))}
            </div>

            {/* Periodic table grid */}
            <div className="overflow-x-auto pb-4">
                <div className="min-w-[900px] mx-auto px-2">
                    {/* Main table — rows 1-7, cols 1-18 */}
                    <div className="grid gap-[3px] md:gap-1 mb-4"
                        style={{ gridTemplateColumns: 'repeat(18, minmax(42px, 1fr))', gridTemplateRows: 'repeat(7, minmax(48px, 56px))' }}>
                        {elements
                            .filter(el => el.row <= 7)
                            .filter(el => !filter || el.category === filter)
                            .map(el => (
                                <ElementTile key={el.number} element={el}
                                    onClick={setSelectedElement}
                                />
                            ))}
                    </div>

                    {/* Spacer label */}
                    <div className="flex items-center gap-3 my-3 px-2">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        <span className="text-[10px] text-gray-600 uppercase tracking-widest">Lanthanides & Actinides</span>
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    </div>

                    {/* Lanthanides (row 9) & Actinides (row 10) */}
                    <div className="grid gap-[3px] md:gap-1"
                        style={{ gridTemplateColumns: 'repeat(15, minmax(42px, 1fr))', gridTemplateRows: 'repeat(2, minmax(48px, 56px))' }}>
                        {elements
                            .filter(el => el.row >= 9)
                            .filter(el => !filter || el.category === filter)
                            .map(el => (
                                <ElementTile
                                    key={el.number}
                                    element={{ ...el, row: el.row - 8, col: el.col - 2 }}
                                    onClick={setSelectedElement}
                                />
                            ))}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {selectedElement && (
                <ElementModal element={selectedElement} onClose={() => setSelectedElement(null)} />
            )}
        </div>
    );
}
