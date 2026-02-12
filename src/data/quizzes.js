export const quizzes = [
    { id: 1, question: "Which element has the atomic number 79?", options: ["Silver", "Gold", "Platinum", "Copper"], answer: 1, category: "atomic-number" },
    { id: 2, question: "What is the lightest element in the periodic table?", options: ["Helium", "Hydrogen", "Lithium", "Carbon"], answer: 1, category: "properties" },
    { id: 3, question: "Which element is essential for all organic life?", options: ["Iron", "Nitrogen", "Carbon", "Oxygen"], answer: 2, category: "properties" },
    { id: 4, question: "Which noble gas is used in neon signs?", options: ["Argon", "Neon", "Xenon", "Krypton"], answer: 1, category: "uses" },
    { id: 5, question: "What element has the chemical symbol 'Fe'?", options: ["Fluorine", "Iron", "Fermium", "Francium"], answer: 1, category: "symbols" },
    { id: 6, question: "Which element is the best conductor of electricity?", options: ["Copper", "Gold", "Silver", "Aluminium"], answer: 2, category: "properties" },
    { id: 7, question: "What is the most abundant element in Earth's crust?", options: ["Silicon", "Iron", "Oxygen", "Aluminium"], answer: 2, category: "properties" },
    { id: 8, question: "Which element glows red-orange in gas discharge tubes?", options: ["Argon", "Helium", "Neon", "Xenon"], answer: 2, category: "properties" },
    { id: 9, question: "What element has the highest melting point?", options: ["Iron", "Tungsten", "Carbon", "Titanium"], answer: 1, category: "properties" },
    { id: 10, question: "Which element is used in rechargeable batteries?", options: ["Sodium", "Potassium", "Lithium", "Calcium"], answer: 2, category: "uses" },
    { id: 11, question: "What is the chemical symbol for Sodium?", options: ["So", "Sd", "Na", "S"], answer: 2, category: "symbols" },
    { id: 12, question: "Which element makes up about 78% of Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Argon", "Carbon"], answer: 1, category: "properties" },
    { id: 13, question: "What element is liquid at room temperature besides Mercury?", options: ["Gallium", "Bromine", "Cesium", "Francium"], answer: 1, category: "properties" },
    { id: 14, question: "Which element is named after the planet Uranus?", options: ["Plutonium", "Neptunium", "Uranium", "Mercury"], answer: 2, category: "history" },
    { id: 15, question: "What element has the chemical symbol 'W'?", options: ["Tungsten", "Wolfram", "Both A and B", "Tin"], answer: 2, category: "symbols" },
    { id: 16, question: "Which halogen is used to purify drinking water?", options: ["Fluorine", "Chlorine", "Bromine", "Iodine"], answer: 1, category: "uses" },
    { id: 17, question: "What is the densest naturally occurring element?", options: ["Lead", "Gold", "Osmium", "Platinum"], answer: 2, category: "properties" },
    { id: 18, question: "Which element is found in every amino acid?", options: ["Carbon", "Nitrogen", "Sulfur", "Phosphorus"], answer: 1, category: "properties" },
    { id: 19, question: "What radioactive element is used in smoke detectors?", options: ["Radium", "Plutonium", "Americium", "Uranium"], answer: 2, category: "uses" },
    { id: 20, question: "Which element was discovered by Marie Curie?", options: ["Radium", "Curium", "Polonium", "Both A and C"], answer: 3, category: "history" },
    { id: 21, question: "What element is the main component of sand?", options: ["Calcium", "Carbon", "Silicon", "Aluminium"], answer: 2, category: "properties" },
    { id: 22, question: "Which element has the symbol 'Hg'?", options: ["Helium", "Mercury", "Hydrogen", "Hafnium"], answer: 1, category: "symbols" },
    { id: 23, question: "What gas do plants absorb during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2, category: "properties" },
    { id: 24, question: "Which alkali metal is used in atomic clocks?", options: ["Sodium", "Rubidium", "Cesium", "Potassium"], answer: 2, category: "uses" },
    { id: 25, question: "What element gives rubies their red color?", options: ["Iron", "Copper", "Chromium", "Cobalt"], answer: 2, category: "properties" },
];

export function getRandomQuestions(count = 10) {
    const shuffled = [...quizzes].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

export default quizzes;
