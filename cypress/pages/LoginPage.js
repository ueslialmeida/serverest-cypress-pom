class LoginPage {
  // --- Mapeamento de Elementos / Seletores ---
  get inputEmail() {
    return cy.get('[data-testid="email"]');
  }

  get inputPassword() {
    return cy.get('[data-testid="senha"]');
  }

  get btnSubmit() {
    return cy.get('[data-testid="entrar"]');
  }

  get btnLogout() {
    return cy.get('[data-testid="logout"]');
  }

  get alertErrorMessage() {
    return cy.get('span');
  }

  get pageHeader() {
    return cy.get('h1');
  }

  // --- Ações de Navegação e Autenticação ---
  visit() {
    cy.visit('/login');
  }

  visitAdminHome() {
    cy.visit('/admin/home');
  }

  fillAndSubmitForm(email, password) {
    if (email) this.inputEmail.type(email);
    if (password) this.inputPassword.type(password);
    this.btnSubmit.click();
  }

  logout() {
    this.btnLogout.click();
  }
}

export default new LoginPage();
