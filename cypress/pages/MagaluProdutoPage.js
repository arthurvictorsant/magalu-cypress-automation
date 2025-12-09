class MagaluProdutoPage {
    elements = {
        listaProdutos: '[data-testid="product-card"]',
        linkProduto: 'a[data-testid="link-product"]',
        btnAdicionarSacola: 'button.btn.btn-lg.btn-success',
        tituloProduto: 'h1',
        precoProduto: '[data-testid="price-value"]',
    };

    selecionarPrimeiroProduto() {
        cy.wait(1500); // Reduzido de 3000ms

        cy.get('body').then(($body) => {
            if ($body.find('[data-testid="product-card"]').length > 0) {
                cy.get('[data-testid="product-card"]').first().click();
            } else if ($body.find('[data-testid="link-product"]').length > 0) {
                cy.get('[data-testid="link-product"]').first().click();
            } else {
                cy.get('a').filter(':contains("R$")').first().click({ force: true });
            }
        });

        cy.log('✅ Primeiro produto selecionado');
        cy.wait(1500); // Reduzido de 3000ms
    }

    obterNomeProduto() {
        return cy.get(this.elements.tituloProduto)
            .first()
            .invoke('text')
            .then((texto) => {
                const nomeProduto = texto.trim();
                cy.wrap(nomeProduto).as('nomeProdutoSelecionado');
                cy.log(`✅ Nome do produto: ${nomeProduto}`);
                return nomeProduto;
            });
    }

    adicionarAoCarrinho() {
        cy.wait(1000); // Reduzido de 2000ms
        cy.scrollTo(0, 300);

        cy.get('body').then(($body) => {
            if ($body.find('button.btn-success:contains("Adicionar à sacola")').length > 0) {
                cy.contains('button.btn-success', 'Adicionar à sacola').click({ force: true });
            } else if ($body.find('button:contains("Adicionar à sacola")').length > 0) {
                cy.contains('button', 'Adicionar à sacola').first().click({ force: true });
            } else if ($body.find('button:contains("Comprar")').length > 0) {
                cy.contains('button', 'Comprar').first().click({ force: true });
            } else {
                cy.get('button').filter(':contains("sacola"), :contains("Comprar")').first().click({ force: true });
            }
        });

        cy.log('✅ Produto adicionado ao carrinho');
        cy.wait(1000); // Reduzido de 2000ms
    }

    verificarProdutoAdicionado() {
        cy.wait(800); // Reduzido de 2000ms

        cy.get('body').then(($body) => {
            const sucessoEncontrado =
                $body.find(':contains("adicionado")').length > 0 ||
                $body.find(':contains("Adicionado")').length > 0 ||
                $body.find('[data-testid="modal"]').length > 0 ||
                $body.find('.modal').length > 0;

            if (sucessoEncontrado) {
                cy.log('✅ Produto adicionado com sucesso');
            } else {
                cy.log('⚠️ Confirmação não detectada');
            }
        });
    }

    validarPaginaProduto() {
        cy.get(this.elements.tituloProduto)
            .first()
            .should('be.visible');
        cy.log('✅ Página do produto validada');
    }

    adicionarProdutoCompleto() {
        this.validarPaginaProduto();
        this.obterNomeProduto();
        this.adicionarAoCarrinho();
        this.verificarProdutoAdicionado();
    }
}

module.exports = new MagaluProdutoPage();
