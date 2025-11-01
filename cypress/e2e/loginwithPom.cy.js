// /// <reference types="cypress" />
// import Login from '../PageObject/LoginPage';


// //   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

// describe('OrangeHRM Login and Navigation Tests', () => {

//   // Use fixture data globally
//   let data;
//   before(() => {
//     cy.fixture('orangehrm.json').then((data) => {
//     //   data = data;
//     });
//   });
// })
 

// //   beforeEach(() => {
//     // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//     // const loginPage = new Login();
//     // loginPage.enterUsername('Admin');
//     // loginPage.enterPassword('admin123');
//     // loginPage.clickLogin();
//     // loginPage.verifylogin('Dashboard');


//   // Approach 3: Using POM login with Fixture
//   it('Login Test - Using Fixture', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//     const loginPage = new Login();
//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//   });

// //   // === MY INFO PAGE NAVIGATION TESTS (USING POM) ===
// //   it('Navigate to My Info Page', () => {
// //     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// //     const loginPage = new Login();

// //     loginPage.enterUsername(data.username);
// //     loginPage.enterPassword(data.password);
// //     loginPage.clickLogin();
// //     loginPage.verifylogin(data.expectedTitle);
// //     loginPage.clickMyInfoMenu();
// //   });

// //   it('Navigate to Contact Details', () => {
// //     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// //     const loginPage = new Login();

// //     loginPage.enterUsername(data.username);
// //     loginPage.enterPassword(data.password);
// //     loginPage.clickLogin();
// //     loginPage.verifylogin(data.expectedTitle);
// //     loginPage.clickMyInfoMenu();
// //     loginPage.clickContactDetails();
// //   });

// //   it('Navigate to Emergency Contacts', () => {
// //     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// //     const loginPage = new Login();

// //     loginPage.enterUsername(data.username);
// //     loginPage.enterPassword(data.password);
// //     loginPage.clickLogin();
// //     loginPage.verifylogin(data.expectedTitle);
// //     loginPage.clickMyInfoMenu();
// //     loginPage.clickEmergencyContacts();
// //   });

// //   it('Navigate to Dependents', () => {
// //     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// //     const loginPage = new Login();

// //     loginPage.enterUsername(data.username);
// //     loginPage.enterPassword(data.password);
// //     loginPage.clickLogin();
// //     loginPage.verifylogin(data.expectedTitle);
// //     loginPage.clickMyInfoMenu();
// //     loginPage.clickDependents();
// //   });

// //   it('Navigate to Immigration', () => {
// //     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// //     const loginPage = new Login();

// //     loginPage.enterUsername(data.username);
// //     loginPage.enterPassword(data.password);
// //     loginPage.clickLogin();
// //     loginPage.verifylogin(data.expectedTitle);
// //     loginPage.clickMyInfoMenu();
// //     loginPage.clickImmigration();
// //   });

// //   it('Navigate to Memberships', () => {
// //     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// //     const loginPage = new Login();

// //     loginPage.enterUsername(data.username);
// //     loginPage.enterPassword(data.password);
// //     loginPage.clickLogin();
// //     loginPage.verifylogin(data.expectedTitle);
// //     loginPage.clickMyInfoMenu();
// //     loginPage.clickMemberships();
// //   });

/// <reference types="cypress" />
import Login from '../PageObject/LoginPage';

describe('OrangeHRM Login and Navigation Tests', () => {

  // Use fixture data globally
  let data;
  before(() => {
    cy.fixture('orangehrm.json').then((fData) => {
      data = fData;
    });
  });

  //Using POM 
  it('Login Test - Using POM', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const loginPage = new Login();
    loginPage.enterUsername('Admin');
    loginPage.enterPassword('admin123');
    loginPage.clickLogin();
    loginPage.verifylogin('Dashboard');
  });

  // Approach 3: Using POM with Fixture
  it('Login Test - Using Fixture', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const loginPage = new Login();
    loginPage.enterUsername(data.username);
    loginPage.enterPassword(data.password);
    loginPage.clickLogin();
    loginPage.verifylogin(data.expectedTitle);
  });
})
