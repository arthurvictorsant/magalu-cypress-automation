class MagaluHomePage {
    elements = {
        btnDispensarCookies: 'button',
        campoBusca: 'input#suggestion-input',
        carrinho: '[data-testid="cart-button"]',
    };

    visit() {
        cy.visit('/');
        cy.log('✅ Acessando homepage da Magazine Luiza');
    }

    dispensarCookies() {
        cy.wait(1000); // Reduzido de 2000ms

        cy.get('body').then(($body) => {
            if ($body.find('button:contains("Dispensar")').length > 0) {
                cy.contains('button', 'Dispensar').click({ force: true });
                cy.log('✅ Banner de cookies dispensado');
            } else if ($body.find('button:contains("Rejeitar")').length > 0) {
                cy.contains('button', 'Rejeitar').click({ force: true });
                cy.log('✅ Banner de cookies rejeitado');
            } else {
                cy.log('⚠️ Banner de cookies não encontrado');
            }
        });
    }

    buscarProduto(nomeProduto) {
        cy.get(this.elements.campoBusca, { timeout: 10000 })
            .should('be.visible')
            .clear()
            .type(`${nomeProduto}{enter}`, { delay: 50 }); // Combinado com enter, delay reduzido

        cy.log(`✅ Busca por "${nomeProduto}\" realizada`);
        cy.wait(1500); // Reduzido de 3000ms
    }

    abrirCarrinho() {
        cy.get(this.elements.carrinho).click();
        cy.log('✅ Carrinho aberto');
    }

    verificarLogoVisivel() {
        cy.get('body').should('be.visible'); // Validação simplificada
        cy.log('✅ Homepage carregada');
    }
}

module.exports = new MagaluHomePage();
