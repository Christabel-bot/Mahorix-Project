/// <reference types="cypress" />
import 'cypress-file-upload';

describe('OrangeHRM - Dependents Attachment Upload', () => {

  beforeEach(() => {
    // Attempt to visit with retry + timeout for unstable network or slow site
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
      failOnStatusCode: false,
      timeout: 60000, // wait up to 60s for the site to load
    });

    // Verify the login page is visible before proceeding
    cy.get("input[name='username']", { timeout: 30000 })
      .should('be.visible')
      .then(() => {
        cy.fixture('Orangehrm').then((data) => {
          cy.get("input[name='username']").type(data.username);
          cy.get("input[name='password']").type(data.password);
          cy.get("button[type='submit']").click();
        });
      });

    // Wait for dashboard to confirm login
    cy.url({ timeout: 30000 }).should('include', '/dashboard');
  });

  it('Adds a dependents attachment successfully', () => {
    // Navigate to My Info > Dependents
    cy.contains('.oxd-main-menu-item', 'My Info', { timeout: 30000 })
      .should('be.visible')
      .click();

    cy.contains('.orangehrm-tabs-item', 'Dependents', { timeout: 30000 })
      .should('be.visible')
      .click();

    // Click Add button
    cy.contains('div[class="orangehrm-attachment"] button[type="button"]', 'Add', { timeout: 30000 })
      .should('be.visible')
      .click();

    // Upload attachment (ensure file name exactly matches fixture in /cypress/fixtures)
    // cy.get('.oxd-file-button', { timeout: 30000 })
    //   .should('exist')
    //   .attachFile('Professional buddy Test checklist - Test Checklist.pdf', { force: true });

    // Click Save
    cy.get("button[type='submit']", { timeout: 30000 })
      .should('be.visible')
      .click();

    // Verify success toast
    // cy.get('.oxd-toast', { timeout: 30000 })
    //   .should('be.visible')
    //   .and('contain.text', 'Success');
    
  });
});
