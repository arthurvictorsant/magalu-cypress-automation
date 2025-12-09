# Magazine Luiza - Automação Cypress E2E

Projeto de automação de testes end-to-end para a Magazine Luiza utilizando Cypress com JavaScript e padrão Page Object Model.

## 🎯 Objetivo

Automatizar o fluxo completo de compra:
1. Acessar a homepage da Magazine Luiza
2. Pesquisar um produto
3. Selecionar o produto
4. Adicionar à sacola
5. Validar que o produto foi adicionado

## 🛠️ Tecnologias

- **Cypress 13.6.0** - Framework de testes E2E
- **JavaScript (Node.js 20)** - Linguagem de programação
- **Mochawesome** - Geração de relatórios HTML
- **Page Object Model** - Padrão de design para organização do código

## 📁 Estrutura do Projeto

```
magalu-cypress-automation/
├── cypress/
│   ├── e2e/
│   │   └── magalu-fluxo.cy.js          # Teste E2E completo
│   ├── fixtures/
│   │   └── produtos-magalu.json        # Dados de produtos para teste
│   ├── pages/
│   │   ├── MagaluHomePage.js           # Page Object da homepage
│   │   ├── MagaluProdutoPage.js        # Page Object de produtos
│   │   └── MagaluCarrinhoPage.js       # Page Object do carrinho
│   └── support/
│       ├── commands.js                  # Comandos customizados
│       └── e2e.js                       # Configurações globais
├── cypress.config.js                    # Configuração do Cypress
├── package.json                         # Dependências e scripts
└── README.md                            # Este arquivo
```

## 🚀 Instalação

```bash
# Clone ou navegue até o diretório do projeto
cd C:\Users\arthu\Downloads\magalu-cypress-automation

# Instale as dependências
npm install
```

## ▶️ Executar Testes

### Teste principal (recomendado)

```bash
npm test
```

Executa o teste E2E completo do fluxo de compra e gera relatório automaticamente.

### Teste com navegador visível

```bash
npm run test:headed
```

Executa o teste mostrando o navegador (útil para debugging).

### Abrir Cypress Test Runner

```bash
npm run cy:open
```

Abre a interface gráfica do Cypress para executar testes interativamente.

### Executar todos os testes

```bash
npm run test:all
```

## 📊 Relatórios

Após executar os testes, o relatório HTML estará disponível em:

```
cypress/reports/html/report.html
```

O relatório inclui:
- ✅ Estatísticas e gráficos de execução
- ✅ Vídeos completos dos testes
- ✅ Screenshots de falhas (quando ocorrem)
- ✅ Detalhes de cada teste executado

## 🎨 Page Object Model

O projeto utiliza o padrão POM para melhor organização:

### MagaluHomePage.js
- `visit()` - Acessa a homepage
- `dispensarCookies()` - Fecha banner de cookies
- `buscarProduto(nome)` - Realiza busca
- `verificarLogoVisivel()` - Valida homepage

### MagaluProdutoPage.js
- `selecionarPrimeiroProduto()` - Seleciona produto da lista
- `obterNomeProduto()` - Captura nome do produto
- `adicionarAoCarrinho()` - Adiciona à sacola
- `verificarProdutoAdicionado()` - Valida adição

### MagaluCarrinhoPage.js
- `verificarProdutoNoCarrinho(nome)` - Valida produto
- `obterQuantidadeProdutos()` - Retorna quantidade
- `verificarCarrinhoNaoVazio()` - Valida carrinho

## 🧪 Fixtures

Os dados de teste estão em `cypress/fixtures/produtos-magalu.json`:

```json
{
  "produtos": [
    {
      "termo_busca": "geladeira",
      "nome_esperado": "Geladeira",
      "categoria": "Eletrodomésticos"
    }
  ]
}
```

## ⚙️ Configuração

**cypress.config.js:**
- `baseUrl`: https://www.magazineluiza.com.br
- `defaultCommandTimeout`: 15000ms (15s)
- `pageLoadTimeout`: 60000ms (60s)
- `viewportWidth`: 1920px
- `viewportHeight`: 1080px

## 🔍 Seletores Principais

Identificados durante exploração do site:

- **Barra de busca**: `input#suggestion-input`
- **Banner de cookies**: `button:contains("Dispensar")`
- **Botão adicionar**: `button.btn-success:contains("Adicionar à sacola")`
- **Produtos**: Links com preços (R$)

## 🐛 Troubleshooting

### Erro de dependências

```bash
rm -rf node_modules package-lock.json
npm install
```

### Limpar relatórios antigos

```bash
npm run clean:reports
```

### Limpar cache do Cypress

```bash
npx cypress cache clear
npx cypress cache list
npm install
```

## 📝 Notas Importantes

- O projeto inclui tratamento de erros não capturados para evitar falhas por scripts de terceiros
- Múltiplos seletores fallback garantem maior robustez
- Waits estratégicos garantem carregamento completo das páginas
- Logs detalhados facilitam debugging

## 🎓 Baseado em

Este projeto foi criado baseado na estrutura do projeto `Teste_Tecnico_Ene` (EBAC Shop), adaptado para a Magazine Luiza.

## 📄 Licença

ISC
