import { faker } from '@faker-js/faker';
import loginPage from '../../pages/LoginPage';

describe('Authentication module positive tests', () => {
  before(() => {
    cy.env(['ADMIN_EMAIL', 'ADMIN_PASSWORD']).then(({ ADMIN_EMAIL, ADMIN_PASSWORD }) => {
      cy.createAdminTestUser(ADMIN_EMAIL, ADMIN_PASSWORD);
    });
  });

  beforeEach(() => {
    cy.env(['ADMIN_EMAIL', 'ADMIN_PASSWORD']).then(({ ADMIN_EMAIL, ADMIN_PASSWORD }) => {
      cy.login(ADMIN_EMAIL, ADMIN_PASSWORD);
    });

    loginPage.visitAdminHome();
  });

  it('should login successfully', () => {
    loginPage.pageHeader.should('be.visible').and('include.text', 'Bem Vindo');
  });

  it('should logout successfully', () => {
    loginPage.logout();

    loginPage.pageHeader.should('be.visible').and('have.text', 'Login');
    loginPage.inputEmail.should('be.visible');
    loginPage.inputPassword.should('be.visible');
    loginPage.btnSubmit.should('be.visible');
  });
});

describe('Authentication module negative tests', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('should not login using invalid credentials', () => {
    loginPage.fillAndSubmitForm(faker.internet.email(), faker.internet.password());

    loginPage.alertErrorMessage
      .should('be.visible')
      .and('contain.text', 'Email e/ou senha inválidos');
  });

  it('should not login when password field is empty', () => {
    loginPage.fillAndSubmitForm(faker.internet.email(), '');

    loginPage.alertErrorMessage.should('be.visible').and('contain.text', 'Password é obrigatório');
  });

  it('should not login when email field is empty', () => {
    loginPage.fillAndSubmitForm('', faker.internet.password());

    loginPage.alertErrorMessage.should('be.visible').and('contain.text', 'Email é obrigatório');
  });
});
