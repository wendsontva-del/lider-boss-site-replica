document.addEventListener('DOMContentLoaded', () => {
    const contactList = document.getElementById('contact-list');
    const extractNumbersBtn = document.getElementById('extract-numbers-btn');
    const numberCount = document.getElementById('number-count');
    const generateScriptsBtn = document.getElementById('generate-scripts-btn');
    const copyAllBtn = document.getElementById('copy-all-btn');
    const firstNameInput = document.getElementById('first-name');
    const segmentSelect = document.getElementById('segment');
    const intentionSelect = document.getElementById('intention');

    let extractedNumbers = [];

    extractNumbersBtn.addEventListener('click', () => {
        const text = contactList.value;
        const numbers = text.match(/\d+/g);
        extractedNumbers = numbers ? numbers.map(num => num.trim()) : [];
        numberCount.textContent = extractedNumbers.length;
        console.log('Números extraídos:', extractedNumbers);
    });

    generateScriptsBtn.addEventListener('click', () => {
        const firstName = firstNameInput.value;
        const segment = segmentSelect.value;
        const intention = intentionSelect.value;

        if (!firstName || !segment || !intention) {
            alert('Por favor, preencha todos os campos de configuração.');
            return;
        }

        if (extractedNumbers.length === 0) {
            alert('Por favor, extraia os números de contato primeiro.');
            return;
        }

        let scripts = [];
        extractedNumbers.forEach(number => {
            // Simplified script generation logic for demonstration
            const script = `Olá ${firstName}, vi que você atua no segmento de ${segment} e tem interesse em ${intention}. Gostaria de conversar? (Contato: ${number})`;
            scripts.push(script);
        });

        // For now, just log the scripts. In a real app, you'd display them.
        console.log('Scripts Gerados:', scripts.join('\n\n'));
        alert('Scripts gerados! Verifique o console para visualizá-los.');
    });

    copyAllBtn.addEventListener('click', () => {
        // This part would need actual script content to copy
        alert('Funcionalidade de copiar todos os scripts não implementada nesta réplica.');
    });
});

