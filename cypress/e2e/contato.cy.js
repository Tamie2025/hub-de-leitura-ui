/// <reference types="cypress" />

describe('Funcionalidade: Contato', () => {

  beforeEach(() => {
    cy.visit('index.html');
  });

  it('deve preencher formulário de contato com sucesso', () => {
    cy.get('[name="name"]').type('Tamires Pissolato');
    cy.get('[name="email"]').type('tamires.pissolato@example.com');
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('[name="message"]').type('Gostaria de sugerir melhorias para o site.');
    cy.get('#btn-submit').click();
    cy.contains('Contato enviado com sucesso!').should('exist');
  });


  it('deve exibir mensagem de erro ao submeter formulário sem preencher nome', () => {
    cy.get('[name="name"]').clear();
    cy.get('[name="email"]').type('tamires.pissolato@example.com');
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('[name="message"]').type('Gostaria de sugerir melhorias para o site.');
    cy.get('#btn-submit').click();
    cy.contains('Por favor, preencha o campo Nome.').should('exist');
  });

  it('deve exibir mensagem de erro ao submeter formulário sem preencher email', () => {
    cy.get('[name="name"]').type('Tamires Pissolato');
    cy.get('[name="email"]').clear();
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('[name="message"]').type('Gostaria de sugerir melhorias para o site.');
    cy.get('#btn-submit').click();
    cy.contains('Por favor, preencha o campo E-mail.').should('exist');
  });

  it('deve exibir mensagem de erro ao submeter formulário sem selecionar assunto', () => {
    cy.get('[name="name"]').type('Tamires Pissolato');
    cy.get('[name="email"]').type('tamires.pissolato@example.com');
    cy.get('[name="subject"]').select('');
    cy.get('[name="message"]').type('Gostaria de sugerir melhorias para o site.');
    cy.get('#btn-submit').click();
    cy.contains('Por favor, selecione o Assunto.').should('exist');
  });

  it('deve exibir mensagem de erro ao submeter formulário sem preencher mensagem', () => {
    cy.get('[name="name"]').type('Tamires Pissolato');
    cy.get('[name="email"]').type('tamires.pissolato@example.com');
    cy.get('[name="subject"]').select('Sugestões');
    cy.get('[name="message"]').clear();
    cy.get('#btn-submit').click();
    cy.contains('Por favor, escreva sua Mensagem.').should('exist');
  });


});