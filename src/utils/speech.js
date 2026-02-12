/**
 * Speak text using the Web Speech API.
 * Returns the SpeechSynthesisUtterance so it can be cancelled.
 */
export function speak(text, options = {}) {
    if (!('speechSynthesis' in window)) {
        console.warn('Web Speech API not supported');
        return null;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || 0.9;
    utterance.pitch = options.pitch || 1;
    utterance.volume = options.volume || 1;

    // Try to find a good English voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google'))
        || voices.find(v => v.lang.startsWith('en-US'))
        || voices.find(v => v.lang.startsWith('en'));

    if (englishVoice) {
        utterance.voice = englishVoice;
    }

    utterance.onend = options.onEnd || null;
    utterance.onerror = options.onError || null;

    window.speechSynthesis.speak(utterance);
    return utterance;
}

/**
 * Stop all speech
 */
export function stopSpeech() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}

/**
 * Check if speech is currently active
 */
export function isSpeaking() {
    if ('speechSynthesis' in window) {
        return window.speechSynthesis.speaking;
    }
    return false;
}

/**
 * Generate narration text for an element
 */
export function getElementNarration(element) {
    const categoryName = element.category.replace(/-/g, ' ');
    return `${element.name}, atomic number ${element.number}. ` +
        `It is a ${categoryName} with an atomic weight of ${element.atomicWeight}. ` +
        `Its electron configuration is ${element.electronConfig}. ` +
        `${element.description}`;
}

/**
 * Generate narration text for a reaction
 */
export function getReactionNarration(reaction) {
    return `${reaction.name}. ${reaction.description}`;
}
