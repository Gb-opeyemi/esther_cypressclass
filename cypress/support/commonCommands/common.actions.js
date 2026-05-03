// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })



Cypress.Commands.add('clickElement', (element) => { 
    cy.get(element).should('be.visible').click();
 })

 Cypress.Commands.add('typeText', (element, text) => { 
    cy.get(element).should('be.visible').type(text);
})

 Cypress.Commands.add('clearText', (element) => { 
    cy.get(element).should('be.visible').clear();
})

 Cypress.Commands.add('verifyElement', (element) => { 
    cy.get(element).should('be.visible');
})

 Cypress.Commands.add('verifyText', (element, text) => { 
    cy.get(element).should('contain', text);
})

Cypress.Commands.add('login', (email, password) => { 
    cy.typeText('#user-name', email);
    cy.typeText('#password', password);
    cy.clickElement('#login-button');
})



