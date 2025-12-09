// Custom commands for Magazine Luiza automation

Cypress.Commands.add('dispensarCookiesMagalu', () => {
    cy.get('body').then($body => {
        if ($body.find('button:contains("Dispensar")').length > 0) {
            cy.contains('button', 'Dispensar').click({ force: true });
            cy.log('✅ Cookies dispensados');
        } else if ($body.find('button:contains("Rejeitar")').length > 0) {
            cy.contains('button', 'Rejeitar').click({ force: true });
            cy.log('✅ Cookies rejeitados');
        }
    });
});

Cypress.Commands.add('buscarProdutoMagalu', (nomeProduto) => {
    cy.get('input#suggestion-input', { timeout: 10000 })
        .should('be.visible')
        .clear()
        .type(`${nomeProduto}{enter}`, { delay: 100 });

    cy.log(`✅ Busca por "${nomeProduto}" realizada`);
    cy.wait(3000);
});

Cypress.Commands.add('adicionarPrimeiroAoCarrinho', () => {
    cy.wait(3000);

    // Seleciona primeiro produto
    cy.get('body').then(($body) => {
        if ($body.find('[data-testid="product-card"]').length > 0) {
            cy.get('[data-testid="product-card"]').first().click();
        } else {
            cy.get('a').filter(':contains("R$")').first().click({ force: true });
        }
    });

    cy.wait(3000);

    // Adiciona ao carrinho
    cy.contains('button', 'Adicionar à sacola').first().click({ force: true });
    cy.log('✅ Produto adicionado ao carrinho');
});
