import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { categoryColors, getCategoryClass } from '../data/elements';

export default function ElementTile({ element, onClick }) {
    const [hovered, setHovered] = useState(false);
    const catClass = getCategoryClass(element.category);
    const catColor = categoryColors[element.category]?.bg || '#94a3b8';

    return (
        <div
            className={`element-tile ${catClass} relative flex flex-col items-center justify-center p-1 select-none`}
            style={{
                gridRow: element.row,
                gridColumn: element.col,
                '--element-color': catColor,
                minWidth: 0,
                minHeight: 0,
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={() => onClick(element)}
            role="button"
            tabIndex={0}
            aria-label={`${element.name}, atomic number ${element.number}`}
        >
            {/* Atomic number */}
            <span className="text-[9px] md:text-[10px] opacity-60 leading-none font-mono">
                {element.number}
            </span>

            {/* Symbol */}
            <span
                className="text-sm md:text-lg font-bold leading-tight"
                style={{ color: catColor }}
            >
                {element.symbol}
            </span>

            {/* Name */}
            <span className="text-[7px] md:text-[8px] opacity-50 leading-none truncate w-full text-center">
                {element.name}
            </span>

            {/* Tooltip on hover */}
            {hovered && (
                <div className="tooltip text-xs">
                    <div className="font-semibold text-sm" style={{ color: catColor }}>
                        {element.name}
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5">
                        {categoryColors[element.category]?.label}
                    </div>
                    <div className="text-[11px] text-gray-300 mt-1">
                        Weight: {element.atomicWeight}
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5 max-w-[200px] whitespace-normal">
                        {element.description}
                    </div>
                </div>
            )}
        </div>
    );
}
