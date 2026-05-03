/// <reference types="cypress" />

describe('Login Test Suite', () => {
    beforeEach(() => {
        cy.visit('/')
    })
    it('Login with invalid email and valid password', () => {
        cy.login('invalid_email', 'secret_sauce');
        cy.clearText('#user-name');
        cy.clearText('#password');
        // cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        // cy.get('[data-test="shopping-cart-link"]').click();
        // cy.get('[data-test="checkout"]').click(); 
    })
    it('Login with valid email and invalid password', () => {
        cy.login('standard_user', 'invalid_password');
        cy.clearText('#user-name');
        cy.clearText('#password');
    })
    it('Login with valid email and valid password', () => {
        cy.login('standard_user', 'secret_sauce');
    })
});