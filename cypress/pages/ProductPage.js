class ProductPage {
  // --- Mapeamento de Elementos / Seletores ---
  get inputName() {
    return cy.get('[data-testid="nome"]');
  }

  get inputPrice() {
    return cy.get('[data-testid="preco"]');
  }

  get inputDescription() {
    return cy.get('[data-testid="descricao"]');
  }

  get inputQuantity() {
    return cy.get('[data-testid="quantity"]');
  }

  get inputFileImage() {
    return cy.get('[data-testid="imagem"]');
  }

  get btnSubmit() {
    return cy.get('[type="submit"]');
  }

  get pageHeader() {
    return cy.get('h1');
  }

  get tableProducts() {
    return cy.get('table');
  }

  get tableRows() {
    return cy.get('tbody tr');
  }

  get alertErrorMessage() {
    return cy.get('span');
  }

  // --- Ações de Navegação e Formulário ---
  visitAdminProductList() {
    cy.visit('/admin/listarprodutos');
  }

  visitAdminProductRegistration() {
    cy.visit('/admin/cadastrarprodutos');
  }

  fillAndSubmitForm({ nome, preco, descricao, quantidade, image }) {
    if (nome) this.inputName.type(nome);
    if (preco) this.inputPrice.type(preco);
    if (descricao) this.inputDescription.type(descricao);
    if (quantidade) this.inputQuantity.type(quantidade);
    if (image) this.inputFileImage.selectFile(image);

    this.btnSubmit.click();
  }

  getProductRow(productName) {
    return cy.contains('tr', productName);
  }

  deleteProductByName(productName) {
    this.getProductRow(productName).find('button').contains('Excluir').click();
  }
}

export default new ProductPage();
