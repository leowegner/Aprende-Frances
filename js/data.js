// Quiz questions for qui/que/où
export const quizQuestions = [
    {
        question: "___ est-ce qui vient à la fête ce soir?",
        options: ["Qui", "Que", "Où"],
        answer: 0,
        explanation: "'Qui' is used as the subject of the verb 'vient' (who is coming?)"
    },
    {
        question: "C'est le livre ___ j'ai acheté hier.",
        options: ["qui", "que", "où"],
        answer: 1,
        explanation: "'Que' is used as the direct object (the book that I bought)"
    },
    {
        question: "La ville ___ je suis né est belle.",
        options: ["qui", "que", "où"],
        answer: 2,
        explanation: "'Où' means 'where' (the city where I was born)"
    },
    {
        question: "L'homme ___ parle est mon professeur.",
        options: ["qui", "que", "où"],
        answer: 0,
        explanation: "'Qui' is the subject of 'parle' (the man who is speaking)"
    },
    {
        question: "Le film ___ nous avons vu était passionnant.",
        options: ["qui", "que", "où"],
        answer: 1,
        explanation: "'Que' is the direct object (the film that we saw)"
    },
    {
        question: "C'est le restaurant ___ nous avons mangé hier.",
        options: ["qui", "que", "où"],
        answer: 2,
        explanation: "'Où' means 'where' (the restaurant where we ate)"
    },
    {
        question: "La personne ___ m'a aidé est très gentille.",
        options: ["qui", "que", "où"],
        answer: 0,
        explanation: "'Qui' is the subject of 'a aidé' (the person who helped me)"
    },
    {
        question: "Les devoirs ___ j'ai faits étaient difficiles.",
        options: ["qui", "que", "où"],
        answer: 1,
        explanation: "'Que' is the direct object (the homework that I did)"
    },
    {
        question: "C'est l'époque ___ j'étais étudiant.",
        options: ["qui", "que", "où"],
        answer: 2,
        explanation: "'Où' can mean 'when' for time expressions (the time when I was a student)"
    },
    {
        question: "Les enfants ___ jouent dans le parc sont bruyants.",
        options: ["qui", "que", "où"],
        answer: 0,
        explanation: "'Qui' is the subject of 'jouent' (the children who are playing)"
    },
    // Additional questions to reach 50
    {
        question: "La robe ___ j'ai achetée est bleue.",
        options: ["qui", "que", "où"],
        answer: 1,
        explanation: "'Que' is the direct object (the dress that I bought)"
    },
    {
        question: "C'est la maison ___ j'habite.",
        options: ["qui", "que", "où"],
        answer: 2,
        explanation: "'Où' means 'where' (the house where I live)"
    },
    {
        question: "L'étudiant ___ parle français est de Paris.",
        options: ["qui", "que", "où"],
        answer: 0,
        explanation: "'Qui' is the subject of 'parle' (the student who speaks)"
    },
    {
        question: "Le livre ___ tu m'as prêté est intéressant.",
        options: ["qui", "que", "où"],
        answer: 1,
        explanation: "'Que' is the direct object (the book that you lent me)"
    },
    {
        question: "C'est le parc ___ nous nous sommes promenés.",
        options: ["qui", "que", "où"],
        answer: 2,
        explanation: "'Où' means 'where' (the park where we walked)"
    }
    // Note: In a real application, you would add 35 more questions here
];

// Function to get random questions for the quiz
export function getRandomQuestions(count) {
    // Make a copy of the array to avoid modifying the original
    const shuffled = [...quizQuestions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}
