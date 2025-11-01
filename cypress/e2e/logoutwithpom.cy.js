/// <reference types="cypress" />
import Login from '../PageObject/LoginPage';
Cypress.on('uncaught:exception', () => {
  return false;
});


describe('OrangeHRM Logout Test', () => {

  // === WITHOUT POM ===
  it('Logout Test (Without POM)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    cy.title().should('eq', 'OrangeHRM');

    cy.get("input[name='username']").type('Admin');
    cy.get("input[name='password']").type('admin123');
    cy.get("button[type='submit']").click();

    // Verify successful login
    cy.get('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')
      .should('have.text', 'Dashboard');

    // Perform logout
    cy.get('.oxd-userdropdown-tab').click();
    cy.contains('.oxd-userdropdown-link', 'Logout').click();

    // Verify redirected back to login page
    cy.url().should('include', '/auth/login');
  });

  // === USING POM ===
  it('Logout Test (Using POM)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const loginPage = new Login();
    loginPage.enterUsername('Admin');
    loginPage.enterPassword('admin123');
    loginPage.clickLogin();
    loginPage.verifylogin('Dashboard');

    // Logout steps (direct Cypress commands)
    cy.get('.oxd-userdropdown-tab').click();
    cy.contains('.oxd-userdropdown-link', 'Logout').click();

    cy.url().should('include', '/auth/login');
  });

  // === USING FIXTURE + POM ===
  it('Logout Test (Using Fixture + POM)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.fixture('orangehrm.json').then((data) => {
      const loginPage = new Login();
      loginPage.enterUsername(data.username);
      loginPage.enterPassword(data.password);
      loginPage.clickLogin();
      loginPage.verifylogin(data.expectedTitle);

      // Logout
      cy.get('.oxd-userdropdown-tab').click();
      cy.contains('.oxd-userdropdown-link', 'Logout').click();

      cy.url().should('include', '/auth/login');
    });
  });

});
