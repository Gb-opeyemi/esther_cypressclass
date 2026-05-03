/// <reference types="cypress" />

describe('Login Test Suite', () => {
    beforeEach(() => {
        cy.visit('/')
    })
    it('Login with invalid email and valid password', () => {
        cy.get('#user-name').type('invalid_user');
        cy.get('#password').type('secret_sauce');
        cy.get('#login-button').click();
        cy.get('#user-name').clear();
        cy.get('#password').clear();
        // cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        // cy.get('[data-test="shopping-cart-link"]').click();
        // cy.get('[data-test="checkout"]').click(); 
    })
    it('Login with valid email and invalid password', () => {
        cy.get('#user-name').type('standard_user');
        cy.get('#password').type('secret_sce');
        cy.get('#login-button').click();
        cy.get('#user-name').clear();
        cy.get('#password').clear();

    })
    it('Login with valid email and valid password', () => {
        cy.get('#user-name').type('standard_user');
        cy.get('#password').type('secret_sauce');
        cy.get('#login-button').click();
        cy.get('#user-name').clear();
        cy.get('#password').clear();
    })

})