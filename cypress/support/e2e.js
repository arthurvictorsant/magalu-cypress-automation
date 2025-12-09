import './commands';
import addContext from 'mochawesome/addContext';

Cypress.on('uncaught:exception', (err, runnable) => {
    // Retorna false para evitar que o Cypress falhe o teste por erros não capturados
    // Comum em sites de terceiros com muitos scripts
    if (err.message.includes('appendChild') ||
        err.message.includes('autocomplete') ||
        err.message.includes('ResizeObserver') ||
        err.message.includes('gtag')) {
        return false;
    }
    return false; // Ignora todos os erros não capturados para este projeto
});

// Adicionar vídeo ao relatório após cada teste
Cypress.on('test:after:run', (test, runnable) => {
    if (test.state === 'failed' || test.state === 'passed') {
        const videoPath = `videos/${Cypress.spec.name}.mp4`;
        addContext({ test }, {
            title: 'Vídeo do Teste',
            value: `../../${videoPath}`
        });
    }
});
