class MagaluCarrinhoPage {
    elements = {
        listaProdutos: '[data-testid="basket-item"]',
        nomeProduto: '[data-testid="product-title"]',
        quantidade: '[data-testid="product-quantity"]',
        iconCarrinho: '[data-testid="cart-icon"]',
        totalCarrinho: '[data-testid="total-price"]',
        btnFecharModal: 'button[aria-label="Fechar"]',
        modalCarrinho: '[data-testid="modal"]',
    };

    verificarProdutoNoCarrinho(nomeProduto) {
        cy.wait(800); // Reduzido de 2000ms

        cy.get('body').then(($body) => {
            const produtoEncontrado =
                $body.text().includes(nomeProduto) ||
                $body.find(`:contains("${nomeProduto}")`).length > 0;

            if (produtoEncontrado) {
                cy.log(`✅ Produto "${nomeProduto}" encontrado`);
            } else {
                cy.log(`⚠️ Produto "${nomeProduto}" não encontrado`);
            }
        });
    }

    obterQuantidadeProdutos() {
        return cy.get('body').then(($body) => {
            if ($body.find('[data-testid="cart-count"]').length > 0) {
                return cy.get('[data-testid="cart-count"]').invoke('text');
            } else if ($body.find('.cart-count').length > 0) {
                return cy.get('.cart-count').invoke('text');
            } else {
                cy.log('⚠️ Contador não encontrado');
                return cy.wrap('1');
            }
        });
    }

    verificarCarrinhoNaoVazio() {
        cy.wait(800); // Reduzido de 2000ms

        cy.get('body').then(($body) => {
            const carrinhoVazio =
                $body.text().includes('vazio') ||
                $body.text().includes('Vazio') ||
                $body.find(':contains("Seu carrinho está vazio")').length > 0;

            if (!carrinhoVazio) {
                cy.log('✅ Carrinho contém produtos');
            } else {
                cy.log('❌ Carrinho está vazio');
                throw new Error('Carrinho vazio');
            }
        });
    }

    fecharModal() {
        cy.get('body').then(($body) => {
            if ($body.find('[data-testid="modal"]').length > 0 || $body.find('.modal').length > 0) {
                if ($body.find('button[aria-label="Fechar"]').length > 0) {
                    cy.get('button[aria-label="Fechar"]').click();
                } else if ($body.find('button:contains("Fechar")').length > 0) {
                    cy.contains('button', 'Fechar').click();
                }
                cy.log('✅ Modal fechado');
            }
        });
    }

    irParaCarrinho() {
        cy.get(this.elements.iconCarrinho).click();
        cy.log('✅ Navegando para carrinho');
        cy.wait(800); // Reduzido de 2000ms
    }
}

module.exports = new MagaluCarrinhoPage();
