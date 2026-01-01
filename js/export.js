import { quizQuestions } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const exportButton = document.getElementById('export-pdf-button');
    if (exportButton) {
        exportButton.addEventListener('click', exportToPDF);
    }
});

function exportToPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Get 10 random questions
    const pdfQuestions = [...quizQuestions].sort(() => 0.5 - Math.random()).slice(0, 7);

    doc.setFontSize(18);
    doc.text('Qui / Que / Où - Practice Quiz', 105, 20, null, null, 'center');

    let y = 40;
    doc.setFontSize(12);

    pdfQuestions.forEach((q, index) => {
        if (y > 260) {
            doc.addPage();
            y = 20;
        }
        const questionText = `${index + 1}. ${q.question.replace(/___/g, '...')}`;
        doc.text(questionText, 15, y);
        y += 8;
        doc.text(`a) ${q.options[0]}`, 20, y);
        y += 8;
        doc.text(`b) ${q.options[1]}`, 20, y);
        y += 8;
        doc.text(`c) ${q.options[2]}`, 20, y);
        y += 12; // Add extra space between questions
    });

    // Add footer
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.text('Leo Learning', 105, 285, null, null, 'center');
    }

    doc.save('french-quiz-practice.pdf');
}
