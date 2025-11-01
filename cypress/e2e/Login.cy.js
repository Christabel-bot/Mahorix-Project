/// <reference types="cypress" />

describe('Login to OrangeHRM', () => {
 
 beforeEach(() => {
 cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 cy.get("input[name='username']", { timeout: 10000 }).should('be.visible');
 });

 it('Login Test', () => {
 cy.fixture('Orangehrm').then((data) => {
 cy.get("input[name='username']").type(data.username);
 cy.get("input[name='password']").type(data.password);
 cy.get("button[type='submit']").click();
 });
 });
 
it('My Info Page Navigation', () => {
 // Reuse the same login step
 cy.fixture('Orangehrm').then((data) => {
 cy.get("input[name='username']").type(data.username);
 cy.get("input[name='password']").type(data.password);
 cy.get("button[type='submit']").click();

 
 // Click the “My Info” menu item safely
 cy.contains('.oxd-main-menu-item', 'My Info', { timeout: 10000 }).click();
 


 //My Personal details and contact details
 
 it('My personal details', () => {
 // Navigate to My Info tab
 cy.get('.oxd-main-menu-item').contains('My Info').click();

 // Wait for personal details tab to load
 cy.get('.orangehrm-tabs-item.--active', { timeout: 10000 }).should('be.visible').click();

 // Fill in personal details
 cy.get("input[placeholder='First Name']", { timeout: 10000 }).should('be.visible').clear().type('Chris');

 cy.get("input[placeholder='Middle Name']").clear().type('Adedeji');
 cy.get("input[placeholder='Last Name']").clear().type('Ojo');

 cy.get('input[placeholder="Employee Id"]', { timeout: 15000 }).should('be.visible').clear().type('009');

 cy.get("input[placeholder='Other Id']").clear().type('12345');
 cy.get(".oxd-input.oxd-input--focus").clear().type('41234567');
 cy.get("input[placeholder='License Expiry Date']").type('2025-12-31');
 cy.get("input[placeholder='SSN Number']").clear().type('987-65-4320');
 cy.get("input[placeholder='SIN Number']").clear().type('123-456-789');
 cy.get("input[placeholder='Date of Birth']").type('1996-01-01');

 // --- NATIONALITY Dropdown ---
 cy.get('.oxd-select-text-input').eq(0).click(); // click the first dropdown (Nationality)
 cy.get('.oxd-select-dropdown', { timeout: 10000 }).should('be.visible').contains('Nigerian').click();

 // --- MARITAL STATUS Dropdown ---
 cy.get('.oxd-select-text-input').eq(1).click(); // click the second dropdown (Marital Status)
 cy.get('.oxd-select-dropdown', { timeout: 10000 }).should('be.visible').contains('Single').click();

 // --- GENDER Radio ---
 cy.get('input[type="radio"]').eq(0).check({ force: true }); // select Male (adjust index if needed)

 // --- Save ---
 cy.get("button[type='submit']", { timeout: 10000 }).should('be.enabled').click();

 // --- Verify Success Message ---
 cy.contains('Successfully Updated', { timeout: 10000 }).should('be.visible');


 it('My contact details', () => {
 cy.get('.orangehrm-tabs-item.--active').contains('Contact details').click();
 cy.get('.oxd-input.oxd-input--active').eq(0).clear().type('Apo Resettlement');
 cy.get('.oxd-input.oxd-input--focus').clear().type('Osun State');

 cy.get('.oxd-select-text-input').eq(0).click(); 
 // click the first dropdown (country)
 cy.get('.oxd-icon.bi-caret-down-fill.oxd-select-text--arrow', { timeout: 10000 }).should('be.visible').contains('Nigerian').click();

cy.get('.oxd-input.oxd-input--focus').eq(3).clear().type('Abuja');
 cy.get('.oxd-input.oxd-input--focus').eq(4).clear().type('900105');
 cy.get('.oxd-input.oxd-input--focus').eq(5).clear().type('2348032278096');
 cy.get('.oxd-input.oxd-input--focus').eq(6).clear().type('2348098765432');
 cy.get('.oxd-input.oxd-input--focus').eq(0).clear().type('Adedejijohn@gmail.com');
 // Save changes
 cy.get('button[type=\'submit\']', { timeout: 10000 }).should('be.enabled').click();


 // Verify success message
 cy.contains('Successfully Updated', { timeout: 10000 }).should('be.visible');

 //Emergency contact
 it('Emergency contact ddetails', () => {
 cy.get('.orangehrm-tabs-item.--active').contains('Emergency Contacts').click();
 cy.get('button.oxd-button.oxd-button--medium.oxd-button--secondary').click();
 cy.get('.oxd-input.oxd-input--focus').eq(0).type('Mary Ojo');
 cy.get('.oxd-input.oxd-input--focus').eq(1).type('Wife');
 cy.get('.oxd-input.oxd-input--focus').eq(2).type('2348034456677');
 cy.get('.oxd-input.oxd-input--focus').eq(3).type('2348098765432');
 cy.get('button[type=\'submit\']', { timeout: 10000 }).should('be.enabled').click();

 // Verify success message
 cy.contains('Successfully Saved', { timeout: 10000 }).should('be.visible');

 

 })

 });
});

 });
 });
});