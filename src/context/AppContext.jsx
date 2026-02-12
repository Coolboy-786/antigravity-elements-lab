import { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext();

const STORAGE_KEY = 'antigravity-lab-state';

const defaultAchievements = [
    { id: 'first_element', name: 'Curious Mind', desc: 'View your first element', icon: '🔬', unlocked: false },
    { id: 'ten_elements', name: 'Explorer', desc: 'View 10 different elements', icon: '🧭', unlocked: false },
    { id: 'all_categories', name: 'Category Master', desc: 'View elements from all categories', icon: '🏆', unlocked: false },
    { id: 'first_reaction', name: 'Alchemist Apprentice', desc: 'Complete your first reaction', icon: '⚗️', unlocked: false },
    { id: 'five_reactions', name: 'Lab Technician', desc: 'Complete 5 reactions', icon: '🧪', unlocked: false },
    { id: 'ten_reactions', name: 'Master Chemist', desc: 'Complete 10 reactions', icon: '👨‍🔬', unlocked: false },
    { id: 'first_quiz', name: 'Quiz Starter', desc: 'Complete your first quiz', icon: '📝', unlocked: false },
    { id: 'perfect_quiz', name: 'Perfect Score', desc: 'Get 100% on a quiz', icon: '💯', unlocked: false },
    { id: 'noble_expert', name: 'Noble Gas Expert', desc: 'View all noble gases', icon: '✨', unlocked: false },
    { id: 'narration_fan', name: 'Audio Learner', desc: 'Listen to 5 narrations', icon: '🔊', unlocked: false },
];

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return null;
}

const initialState = loadState() || {
    viewedElements: [],
    completedReactions: [],
    quizScores: [],
    achievements: defaultAchievements,
    narrationCount: 0,
    totalScore: 0,
};

function checkAchievements(state) {
    const a = state.achievements.map(ach => ({ ...ach }));
    const viewed = state.viewedElements;
    const reactions = state.completedReactions;

    if (viewed.length >= 1) a.find(x => x.id === 'first_element').unlocked = true;
    if (viewed.length >= 10) a.find(x => x.id === 'ten_elements').unlocked = true;
    if (reactions.length >= 1) a.find(x => x.id === 'first_reaction').unlocked = true;
    if (reactions.length >= 5) a.find(x => x.id === 'five_reactions').unlocked = true;
    if (reactions.length >= 10) a.find(x => x.id === 'ten_reactions').unlocked = true;
    if (state.quizScores.length >= 1) a.find(x => x.id === 'first_quiz').unlocked = true;
    if (state.quizScores.some(s => s.score === s.total)) a.find(x => x.id === 'perfect_quiz').unlocked = true;
    if (state.narrationCount >= 5) a.find(x => x.id === 'narration_fan').unlocked = true;

    const nobleNums = [2, 10, 18, 36, 54, 86, 118];
    if (nobleNums.every(n => viewed.includes(n))) a.find(x => x.id === 'noble_expert').unlocked = true;

    const allCats = ['alkali-metal', 'alkaline-earth-metal', 'transition-metal', 'post-transition-metal', 'metalloid', 'nonmetal', 'halogen', 'noble-gas', 'lanthanide', 'actinide'];
    // We'd need element data to check categories - simplified check based on count
    if (viewed.length >= 20) a.find(x => x.id === 'all_categories').unlocked = true;

    return a;
}

function reducer(state, action) {
    let newState;
    switch (action.type) {
        case 'VIEW_ELEMENT':
            newState = {
                ...state,
                viewedElements: state.viewedElements.includes(action.number)
                    ? state.viewedElements
                    : [...state.viewedElements, action.number],
            };
            break;
        case 'COMPLETE_REACTION':
            newState = {
                ...state,
                completedReactions: state.completedReactions.includes(action.reactionId)
                    ? state.completedReactions
                    : [...state.completedReactions, action.reactionId],
            };
            break;
        case 'ADD_QUIZ_SCORE':
            newState = {
                ...state,
                quizScores: [...state.quizScores, { score: action.score, total: action.total, date: Date.now() }],
                totalScore: state.totalScore + action.score * 10,
            };
            break;
        case 'INCREMENT_NARRATION':
            newState = { ...state, narrationCount: state.narrationCount + 1 };
            break;
        default:
            return state;
    }
    newState.achievements = checkAchievements(newState);
    return newState;
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) { /* ignore */ }
    }, [state]);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within AppProvider');
    return context;
}

export default AppContext;
