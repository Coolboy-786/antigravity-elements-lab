import { useState, useEffect } from 'react';
import { getRandomQuestions } from '../data/quizzes';
import { useApp } from '../context/AppContext';

export default function Quiz() {
    const { dispatch } = useApp();
    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [finished, setFinished] = useState(false);
    const [showResult, setShowResult] = useState(false);

    useEffect(() => { startQuiz(); }, []);

    const startQuiz = () => {
        setQuestions(getRandomQuestions(10));
        setCurrent(0); setSelected(null); setScore(0); setStreak(0);
        setFinished(false); setShowResult(false);
    };

    const handleAnswer = (idx) => {
        if (showResult) return;
        setSelected(idx);
        setShowResult(true);
        const correct = idx === questions[current].answer;
        if (correct) {
            setScore(s => s + 1);
            setStreak(s => s + 1);
        } else {
            setStreak(0);
        }
        setTimeout(() => {
            if (current + 1 >= questions.length) {
                const finalScore = correct ? score + 1 : score;
                dispatch({ type: 'ADD_QUIZ_SCORE', score: finalScore, total: questions.length });
                setFinished(true);
            } else {
                setCurrent(c => c + 1);
                setSelected(null);
                setShowResult(false);
            }
        }, 1500);
    };

    if (questions.length === 0) return null;

    const progress = ((current + (showResult ? 1 : 0)) / questions.length) * 100;

    return (
        <div className="animate-fade-in max-w-2xl mx-auto">
            <div className="text-center mb-6">
                <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                    Element Quiz
                </h1>
                <p className="text-gray-500 text-sm mt-2">Test your knowledge of the periodic table</p>
            </div>

            {finished ? (
                <div className="glass-card p-8 text-center animate-scale-in">
                    <div className="text-6xl mb-4">{score >= 8 ? '🏆' : score >= 5 ? '🎉' : '📚'}</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h2>
                    <p className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-1">
                        {score} / {questions.length}
                    </p>
                    <p className="text-sm text-gray-400 mb-6">
                        {score >= 8 ? 'Outstanding! You\'re a chemistry genius!' :
                            score >= 5 ? 'Good job! Keep learning!' :
                                'Keep practicing, you\'ll get better!'}
                    </p>
                    <button onClick={startQuiz}
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold hover:brightness-110 transition-all">
                        Play Again
                    </button>
                </div>
            ) : (
                <div className="glass-card p-6">
                    {/* Progress bar */}
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-gray-500">Question {current + 1}/{questions.length}</span>
                        <div className="flex items-center gap-2">
                            {streak > 1 && (
                                <span className="text-xs px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 animate-scale-in">
                                    🔥 {streak} streak
                                </span>
                            )}
                            <span className="text-xs text-gray-500">Score: {score}</span>
                        </div>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full mb-6 overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }} />
                    </div>

                    {/* Question */}
                    <h3 className="text-lg font-semibold text-white mb-6">{questions[current].question}</h3>

                    {/* Options */}
                    <div className="space-y-3">
                        {questions[current].options.map((opt, idx) => {
                            const isCorrect = showResult && idx === questions[current].answer;
                            const isWrong = showResult && idx === selected && idx !== questions[current].answer;
                            return (
                                <button key={idx} onClick={() => handleAnswer(idx)}
                                    className={`quiz-option w-full text-left flex items-center gap-3
                    ${isCorrect ? 'correct' : ''} ${isWrong ? 'incorrect' : ''}
                    ${showResult ? 'pointer-events-none' : ''}`}>
                                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold
                    ${isCorrect ? 'bg-green-500/30 text-green-400' :
                                            isWrong ? 'bg-red-500/30 text-red-400' :
                                                'bg-white/5 text-gray-500'}`}>
                                        {String.fromCharCode(65 + idx)}
                                    </span>
                                    <span className={`text-sm ${isCorrect ? 'text-green-400' : isWrong ? 'text-red-400' : 'text-gray-300'}`}>
                                        {opt}
                                    </span>
                                    {isCorrect && <span className="ml-auto text-green-400">✓</span>}
                                    {isWrong && <span className="ml-auto text-red-400">✗</span>}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
