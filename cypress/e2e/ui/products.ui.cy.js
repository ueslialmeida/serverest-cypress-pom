import { faker } from '@faker-js/faker';
import { generateProductPayload } from '../../support/utils';
import productPage from '../../pages/ProductPage';

describe('Product management tests', () => {
  before(() => {
    cy.env(['ADMIN_EMAIL', 'ADMIN_PASSWORD']).then(({ ADMIN_EMAIL, ADMIN_PASSWORD }) => {
      cy.createAdminTestUser(ADMIN_EMAIL, ADMIN_PASSWORD);
    });
  });

  beforeEach(() => {
    cy.env(['ADMIN_EMAIL', 'ADMIN_PASSWORD']).then(({ ADMIN_EMAIL, ADMIN_PASSWORD }) => {
      cy.login(ADMIN_EMAIL, ADMIN_PASSWORD);
    });
  });

  it('should list all products', () => {
    productPage.visitAdminProductList();

    productPage.pageHeader.should('be.visible').and('contain.text', 'Lista dos Produtos');
    productPage.tableProducts.should('be.visible');

    productPage.tableRows.first().within(() => {
      cy.get('td').should('have.length.at.least', 5); // Garante as colunas básicas
      cy.get('button').contains('Excluir').should('be.visible'); // Garante a ação
    });

    productPage.tableRows.eq(1).within(() => {
      cy.get('td').should('have.length.at.least', 5);
      cy.get('button').contains('Excluir').should('be.visible');
    });
  });

  it('should create a product with image successfully', () => {
    const testProduct = { ...generateProductPayload(), image: 'cypress/fixtures/test-img.png' };

    productPage.visitAdminProductRegistration();
    productPage.fillAndSubmitForm(testProduct);

    productPage
      .getProductRow(testProduct.nome)
      .should('include.text', testProduct.preco)
      .and('include.text', testProduct.descricao)
      .and('include.text', testProduct.quantidade)
      .and('include.text', 'C:\\fakepath\\test-img.png');
  });

  it('should create a product without image successfully', () => {
    const testProduct = generateProductPayload();

    productPage.visitAdminProductRegistration();
    productPage.fillAndSubmitForm(testProduct);

    productPage
      .getProductRow(testProduct.nome)
      .should('include.text', testProduct.preco)
      .and('include.text', testProduct.descricao)
      .and('include.text', testProduct.quantidade);
  });

  const invalidProducts = [
    {
      field: 'Nome',
      data: { price: '100', description: 'Desc', quantity: 10 },
      error: 'Nome é obrigatório',
    },
    {
      field: 'Preço',
      data: { name: 'Prod', description: 'Desc', quantity: 10 },
      error: 'Preco é obrigatório',
    },
    {
      field: 'Descrição',
      data: { name: 'Prod', price: '100', quantity: 10 },
      error: 'Descricao é obrigatório',
    },
    {
      field: 'Quantidade',
      data: { name: 'Prod', price: '100', description: 'Desc' },
      error: 'Quantidade é obrigatório',
    },
  ];

  invalidProducts.forEach((product) => {
    it(`should not create a product when ${product.field} field is missing`, () => {
      productPage.visitAdminProductRegistration();
      productPage.fillAndSubmitForm(product.data);
      productPage.alertErrorMessage.should('be.visible').and('contain.text', product.error);
    });
  });

  it('should delete a product', () => {
    const testProduct = generateProductPayload();

    productPage.visitAdminProductRegistration();
    productPage.fillAndSubmitForm(testProduct);

    productPage.pageHeader.should('contain.text', 'Lista dos Produtos');
    productPage.deleteProductByName(testProduct.nome);
    productPage.getProductRow(testProduct.nome).should('not.exist');
  });
});
