class UserRegistrationPage {
  // --- Mapeamento de Elementos / Seletores ---
  get inputName() {
    return cy.get('[data-testid="nome"]');
  }

  get inputEmail() {
    return cy.get('[data-testid="email"]');
  }

  get inputPassword() {
    return cy.get('[data-testid="password"]');
  }

  get checkboxAdmin() {
    return cy.get('[data-testid="checkbox"]');
  }

  get btnSubmit() {
    return cy.get('[type="submit"]');
  }

  get alertSuccessMessage() {
    return cy.get('a');
  }

  get alertErrorMessage() {
    return cy.get('span');
  }

  get pageHeader() {
    return cy.get('h1');
  }

  get navbar() {
    return cy.get('#navbarTogglerDemo01');
  }

  get tableRows() {
    return cy.get('tbody tr');
  }

  get tableCells() {
    return cy.get('td');
  }

  // --- Ações de Navegação e Formuário ---
  visitPublicRegistration() {
    cy.visit('/cadastrarusuarios');
  }

  visitAdminUserList() {
    cy.visit('/admin/listarusuarios');
  }

  visitAdminUserRegistration() {
    cy.visit('/admin/cadastrarusuarios');
  }

  fillAndSubmitForm({ nome, email, password, isAdmin = 'false' }) {
    if (nome) this.inputName.type(nome);
    if (email) this.inputEmail.type(email);
    if (password) this.inputPassword.type(password);
    if (isAdmin) this.checkboxAdmin.check();

    this.btnSubmit.click();
  }

  deleteUserByEmail(email) {
    cy.contains('tr', email).find('button').contains('Excluir').click();
  }
}

export default new UserRegistrationPage();
