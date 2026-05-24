import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("I visit the saucedemo website", () => {
cy.visit('/')
});

When("User Logins with {string} and {string}", (email, password) => {
cy.login(email, password);
});

Then("User should see the {string}", (message) => {
cy.verifyElement('.app_logo');
});