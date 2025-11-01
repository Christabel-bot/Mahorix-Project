/// <reference types="cypress" />

describe('OrangeHRM Tests', () => {

  beforeEach(() => {
    // Visit login page before each test
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    
    // Login with fixture data
    cy.fixture('Orangehrm').then((data) => {
      cy.get("input[name='username']", { timeout: 10000 }).should('be.visible').type(data.username);
      cy.get("input[name='password']").should('be.visible').type(data.password);
      cy.get("button[type='submit']").should('be.visible').click();

      // Verify login success
      cy.url().should('include', '/dashboard');
    });
  });

  // ✅ Test 1: Verify successful login
  it('Login Test', () => {
    cy.get('.oxd-topbar-header-title', { timeout: 10000 })
      .should('be.visible');
  });

  // ✅ Test 2: Navigate to My Info page
  it('Navigate to My Info Page', () => {
    cy.contains('.oxd-main-menu-item', 'My Info', { timeout: 10000 })
      .should('be.visible')
      .click();

    cy.url().should('include', '/viewPersonalDetails');
  });

  // ✅ Test 3: Add an Emergency Contact
  it('Adds an Emergency Contact successfully', () => {
    // Navigate to My Info
    cy.contains('.oxd-main-menu-item', 'My Info', { timeout: 15000 })
      .should('be.visible')
      .click();

    // Go to Emergency Contacts tab
    cy.contains('.orangehrm-tabs-item', 'Emergency Contacts', { timeout: 15000 })
      .should('be.visible')
      .click();

    // Click the Add button (ensure only one gets clicked)
    cy.get("button.oxd-button.oxd-button--medium.oxd-button--text", { timeout: 15000 })
      .should('be.visible')
      .first() // ✅ ensures only one button is clicked
      .click();

    // Wait for the emergency contact form to load
    cy.get('form.oxd-form', { timeout: 15000 }).should('be.visible');

    // Fill in the form fields
    cy.get('form.oxd-form input').eq(0).clear().type('Mary Ojo');        // Name
    cy.get('form.oxd-form input').eq(1).clear().type('Mother');          // Relationship
    cy.get('form.oxd-form input').eq(2).clear().type('2348034456677');   // Home Telephone
    cy.get('form.oxd-form input').eq(3).clear().type('2348098765432');   // Mobile

    // Save
    cy.get("button[type='submit']", { timeout: 10000 })
      .should('be.visible')
      .click();

    // Confirm success message appears
    cy.contains(/Successfully Saved|Successfully Added|Successfully Updated/i, { timeout: 15000 })
      .should('be.visible');
  });

});
