/// <reference types="cypress" />

describe('Funcionalidade: Catálogo de livros', () => {

    beforeEach(() => {
        cy.visit('catalog.html');
    });

    it.skip('deve clicar no botão adicionar à cesta', () => {
        cy.get(':nth-child(1) > .card > .card-body > .mt-auto > .d-grid > .btn-primary').click();
        cy.get('#cart-count').should('contain', 1);
    });

    it('deve clicar em todos os botões adicionar à cesta', () => {
        cy.get('.btn-primary').click({ multiple: true });
        cy.get('#cart-count').should('contain', 12);
    });

    it('deve clicar no primeiro botão adicionar à cesta', () => {
        cy.get('.btn-primary').first().click();
        cy.get('#global-alert-container').should('contain', '1984');
        cy.get('#cart-count').should('contain', 1);
    });

    it('deve clicar no último botão adicionar à cesta', () => {
        cy.get('.btn-primary').last().click();
        cy.get('#cart-count').should('contain', 1);
        cy.get('#global-alert-container').should('contain', 'O Alquimista');
    });

    it('deve clicar no terceiro adicionar à cesta', () => {
        cy.get('.btn-primary').eq(2).click();
        cy.get('#global-alert-container').should('contain', 'A Divina Comédia');
    });

        it('deve clicar no quinto adicionar à cesta', () => {
        cy.get('.btn-primary').eq(4).click();
        cy.get('#global-alert-container').should('contain', 'A Metamorfose');
    });

    it('Deve clicar no nome do livro e direcionar para tela do livro', () => {
        cy.contains('Dom Casmurro').click();
        cy.url().should('include', 'book-details');
        cy.get('#add-to-cart-btn').click();
        cy.get('#alert-container').should('contain', 'Livro adicionado à cesta com sucesso');
    });


});