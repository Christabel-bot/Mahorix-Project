/// <reference types="cypress" />   

import Login from '../PageObject/LoginPage';
import MyInfo from '../PageObject/MyInfoPage';

describe('Interact with MyInfo page', () => {

    beforeEach(() => {
    
         cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        cy.wait(5000);

        const lgn = new Login();

        cy.fixture('Orangehrm').then((data) => {
            lgn.enterUsername(data.username);
            lgn.enterPassword(data.password);
            lgn.clickLogin();
            lgn.verifyLogin(data.expectedTitle);

            cy.wait(5000);

});
});
    it('Interact with My Info', () => {

        const inf = new MyInfo();

        cy.fixture('Orangehrm').then((data) => {
            inf.clickMyInfo();

            cy.wait(2000);

            inf.verifyMyInfo(data.expectedHeader);
    });
});

    it('Interact with Contact Details', () => {

        const inf = new MyInfo();

        cy.fixture('Orangehrm').then((data) => {

        inf.clickMyInfo();

        cy.wait(2000);

        inf.clickContactInfo();

        cy.wait(2000);

        inf.verifyMyContactDetails(data.expectedHeader1);
    });

});

    it('Interact with Emergency Contacts', () => {

        const inf = new MyInfo();

        cy.fixture('Orangehrm').then((data) => {

        inf.clickMyInfo();

        cy.wait(2000);

        inf.clickEmergencyContacts();

        cy.wait(2000);

        inf.verifyEmergencyContacts(data.expectedHeader2);
    });
});

    it('Interact with Dependents', () => {

        const inf = new MyInfo();

        cy.fixture('Orangehrm').then((data) => {

        inf.clickMyInfo();

        cy.wait(2000);

        inf.clickDependents();

        cy.wait(2000);

        inf.verifyDependents(data.expectedHeader3);
    });
});
    it('Interact with Immigration', () => {

        const inf = new MyInfo();

        cy.fixture('Orangehrm').then((data) => {

        inf.clickMyInfo();

        cy.wait(2000);

        inf.clickImmigration();

        cy.wait(2000);

        inf.verifyImmigration(data.expectedHeader4);
    });
});

    it('Interact with Membership', () => {

        const inf = new MyInfo();

        cy.fixture('Orangehrm').then((data) => {

        inf.clickMyInfo();

        cy.wait(2000);

        inf.clickMembership();

        cy.wait(2000);

        inf.verifyMembership(data.expectedHeader5);
    });
});
});








// /// <reference types="cypress" />
// import Login from '../PageObject/LoginPage';

// describe('OrangeHRM Login and Navigation Tests', () => {

//   // Use fixture data globally
//   let data;
//   before(() => {
//     cy.fixture('orangehrm.json').then((fData) => {
//       data = fData;
//     });
//   });
// // beforeEach(() => {
  

//   //Using POM 
//   it('Login Test - Using POM', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//     const loginPage = new Login();
//     loginPage.enterUsername('Admin');
//     loginPage.enterPassword('admin123');
//     loginPage.clickLogin();
//     loginPage.verifylogin('Dashboard');
//   });

//   // Approach 3: Using POM with Fixture
//   it('Login Test - Using Fixture', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//     const loginPage = new Login();
//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//   });

//   // === MY INFO PAGE NAVIGATION TESTS (USING POM) ===
//   it('Navigate to My Info Page', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     cy.wait(3000);
//     const loginPage = new Login();

//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//     loginPage.clickMyInfoMenu();
//   });

//   it('Navigate to Contact Details', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     const loginPage = new Login();

//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//     loginPage.clickMyInfoMenu();
//     cy.wait(2000);
//    loginPage.clickContactDetails();

//   })
// // it('Navigate to Contact Details', () => {
// //     cy.fixture('orangehrm.json').then((data) => {
// //          const loginPage = new Login();
// //       loginPage.enterUsername(data.username);
// //     loginPage.enterPassword(data.password);
// //     loginPage.clickLogin();
// //       loginPage.verifylogin(data.expectedTitle);
// //       loginPage.clickMyInfoMenu();
// //     //   loginPage.verifyContactDetailsPresent();
// //       loginPage.clickContactDetails();
// //     });
// //   });

//   it('Navigate to Emergency Contacts', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     const loginPage = new Login();

//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//     loginPage.clickMyInfoMenu();
//     loginPage.clickEmergencyContacts();
//   });

//   it('Navigate to Dependents', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     const loginPage = new Login();

//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//     loginPage.clickMyInfoMenu();
//     loginPage.clickDependents();
//   });

//   it('Navigate to Immigration', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     const loginPage = new Login();

//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//     loginPage.clickMyInfoMenu();
//     loginPage.clickImmigration();
//   });

//   it('Navigate to Memberships', () => {
//     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//     const loginPage = new Login();

//     loginPage.enterUsername(data.username);
//     loginPage.enterPassword(data.password);
//     loginPage.clickLogin();
//     loginPage.verifylogin(data.expectedTitle);
//     loginPage.clickMyInfoMenu();
//     loginPage.clickMemberships();
//   });
// });
