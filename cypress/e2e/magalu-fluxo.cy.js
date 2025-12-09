const MagaluHomePage = require('../pages/MagaluHomePage');
const MagaluProdutoPage = require('../pages/MagaluProdutoPage');
const MagaluCarrinhoPage = require('../pages/MagaluCarrinhoPage');

describe('Magazine Luiza - Fluxo de Compra E2E', () => {
    let produtos;

    before(() => {
        cy.fixture('produtos-magalu').then((data) => {
            produtos = data.produtos;
        });
    });

    beforeEach(() => {
        cy.on('uncaught:exception', (err, runnable) => {
            return false; // Ignora erros não capturados
        });
    });

    it('Deve acessar homepage, pesquisar produto e adicionar à sacola', () => {
        cy.log('**ETAPA 1: Acessando homepage**');
        MagaluHomePage.visit();
        MagaluHomePage.verificarLogoVisivel();

        cy.log('**ETAPA 2: Dispensando cookies**');
        MagaluHomePage.dispensarCookies();

        cy.log('**ETAPA 3: Buscando produto**');
        const produtoTeste = produtos[0];
        MagaluHomePage.buscarProduto(produtoTeste.termo_busca);

        cy.log('**ETAPA 4: Selecionando produto**');
        MagaluProdutoPage.selecionarPrimeiroProduto();

        cy.log('**ETAPA 5: Adicionando à sacola**');
        MagaluProdutoPage.adicionarProdutoCompleto();

        cy.log('**ETAPA 6: Fluxo concluído**');
        cy.get('@nomeProdutoSelecionado').then((nomeProduto) => {
            cy.log(`✅ Produto adicionado: ${nomeProduto}`);
        });
    });

    it('Deve pesquisar múltiplos produtos', () => {
        cy.log('**Teste de busca para múltiplos produtos**');

        produtos.forEach((produto, index) => {
            cy.log(`**Buscando produto ${index + 1}: ${produto.termo_busca}**`);

            MagaluHomePage.visit();

            if (index === 0) {
                MagaluHomePage.dispensarCookies();
            }

            MagaluHomePage.buscarProduto(produto.termo_busca);

            cy.wait(1000); // Reduzido de 3000ms
            cy.get('body').then(($body) => {
                const temResultados =
                    $body.find('a:contains("R$")').length > 0 ||
                    $body.find('[data-testid="product-card"]').length > 0;

                if (temResultados) {
                    cy.log(`✅ Resultados encontrados para "${produto.termo_busca}"`);
                } else {
                    cy.log(`⚠️ Nenhum resultado para "${produto.termo_busca}"`);
                }
            });
        });
    });
});
