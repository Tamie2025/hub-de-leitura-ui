/// <reference types="cypress" />
import { faker } from '@faker-js/faker';

describe('Funcionalidade: Cadastro no Hub de Leitura', () => {

    beforeEach(() => {
        cy.visit('register.html');
    });

    it('deve fazer cadastro com sucesso', () => {
        let email = `tamires.pissolato${Date.now()}@example.com`;
        cy.get('#name').type('Tamires Pissolato');
        cy.get('#email').type(email);
        cy.get('#phone').type('1234567890');
        cy.get('#password').type('SenhaSegura123');
        cy.get('#confirm-password').type('SenhaSegura123');
        cy.get('#terms-agreement').check();
        cy.get('#register-btn').click();
        cy.url().should('include', 'dashboard.html');
    });

    it('deve fazer cadastro com sucesso, usando Faker', () => {
        let nome = faker.person.fullName();
        let email = faker.internet.email();
        cy.get('#name').type(nome);
        cy.get('#email').type(email);
        cy.get('#phone').type('1234567890');
        cy.get('#password').type('SenhaSegura123');
        cy.get('#confirm-password').type('SenhaSegura123');
        cy.get('#terms-agreement').check();
        cy.get('#register-btn').click();
        cy.url().should('include', 'dashboard.html');
        cy.get('#user-name').should('contain', nome);
    });

});