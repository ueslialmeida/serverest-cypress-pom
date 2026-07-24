import { faker } from '@faker-js/faker';
import { generateUserPayload } from '../../support/utils';
import userPage from '../../pages/UserRegistrationPage';

describe('Anonymous user registration', () => {
  it('should register a regular user successfully', () => {
    const testUser = generateUserPayload();

    userPage.visitPublicRegistration();
    userPage.fillAndSubmitForm(testUser);

    userPage.alertSuccessMessage
      .should('be.visible')
      .and('contain.text', 'Cadastro realizado com sucesso');
    cy.url().should('contain', '/home');
    userPage.navbar.should('be.visible');
    userPage.pageHeader.should('contain.text', `Bem Vindo  ${testUser.nome}`);
  });

  it('should register an admin user successfully', () => {
    const testUser = generateUserPayload('true');

    userPage.visitPublicRegistration();
    userPage.fillAndSubmitForm(testUser);

    userPage.alertSuccessMessage
      .should('be.visible')
      .and('contain.text', 'Cadastro realizado com sucesso');
    cy.url().should('contain', '/admin/home');
    userPage.navbar.should('be.visible');
    userPage.pageHeader.should('contain.text', `Bem Vindo  ${testUser.nome}`);
  });

  const invalidUsers = [
    {
      field: 'Email Duplicado',
      data: {
        nome: faker.internet.displayName(),
        email: 'fulano@qa.com',
        password: faker.internet.password(),
      },
      error: 'Este email já está sendo usado',
    },
    {
      field: 'Nome Ausente',
      data: { email: faker.internet.email(), password: faker.internet.password() },
      error: 'Nome é obrigatório',
    },
    {
      field: 'Email Ausente',
      data: { nome: faker.internet.displayName(), password: faker.internet.password() },
      error: 'Email é obrigatório',
    },
    {
      field: 'Password Ausente',
      data: { nome: faker.internet.displayName(), email: faker.internet.email() },
      error: 'Password é obrigatório',
    },
  ];

  invalidUsers.forEach((user) => {
    it(`should not register a user when has ${user.field}`, () => {
      userPage.visitPublicRegistration();
      userPage.fillAndSubmitForm(user.data);
      userPage.alertErrorMessage.should('be.visible').and('include.text', user.error);
    });
  });
});

describe('User management via Admin Panel', () => {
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

  it('should list all users', () => {
    userPage.visitAdminUserList();

    userPage.pageHeader.should('contain.text', 'Lista dos usuários');
    cy.contains('tr', 'Cypress User').should('be.visible');
  });

  it('should create a user via Admin Panel', () => {
    const testUser = generateUserPayload();

    userPage.visitAdminUserRegistration();
    userPage.fillAndSubmitForm(testUser);

    userPage.pageHeader.should('contain.text', 'Lista dos usuários');
    userPage.tableCells.should('contain.text', testUser.nome);
    userPage.tableCells.should('contain.text', testUser.email);
  });

  it('should delete a user via Admin Panel', () => {
    const testUser = generateUserPayload();

    cy.requestCreateUser(testUser);

    userPage.visitAdminUserList();
    userPage.deleteUserByEmail(testUser.email);

    userPage.tableCells.should('not.contain.text', testUser.nome);
    userPage.tableCells.should('not.contain.text', testUser.email);
  });
});
