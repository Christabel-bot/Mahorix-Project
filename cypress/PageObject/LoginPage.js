class login{
 
txtUsername = "input[name='username']"; 
txtPassword = "input[name='password']"; 
LoginButton = "button[type='submit']"; 
DashboardHeader = '.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module'; 
MyInfoMenu = '.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module'; 
ContactDetails = 'a[href="/web/index.php/pim/contactDetails/empNumber/7"]'; 
EmergencyContacts = '.orangehrm-tabs-item.--active'; 
Dependents = 'div:nth-child(4) a:nth-child(1)'; 
Immigration = 'div:nth-child(5) a:nth-child(1)'; 
Memberships = '.orangehrm-tabs-item.--active';

// enterUsername(username){ 
// cy.get(this.txtUsername).type(username); 
// }

// enterPassword(password){
// cy.get(this.txtPassword).type(password); 
// }

// clickLogin(){
// cy.get(this.LoginButton).click();
// }
enterUsername(username) {
    cy.get(this.txtUsername).type(username);
  }

  enterPassword(password) {
    cy.get(this.txtPassword).type(password);
  }

  clickLogin() {
    cy.get(this.LoginButton).click();
  }

  verifylogin(expectedText) {
    cy.get(this.DashboardHeader, { timeout: 10000 }).should('have.text', expectedText);
  }



// verifylogin(expectedTitle){
//  cy.get(this.DashboardHeader).should('have.text', expectedTitle);
//  }

verifyMyInfoMenu(){ 
cy.get(this.MyInfoMenu).click();
}
clickMyInfoMenu() {
    cy.get(this.MyInfoMenu).click();
}


}
export default login;
// clickContactDetails() {
//     cy.get(this.ContactDetails).click();
//   }

// // verifyContactDetails(){
// //     cy.get(this.ContactDetails).click();
// //   }
// // clickContactDetails() {
// //     cy.get('.orangehrm-tabs-item').click();
// //   }


// // verifyContactDetailsPresent() {
// //   cy.get(this.ContactDetails, { timeout: 10000 })
// //     .contains('Contact Details')
// //     .should('exist');
// // }



// clickEmergencyContacts() {
//     cy.get(this.EmergencyContacts).click();
// }

// clickDependents() {
//     cy.get(this.Dependents).click();
// }

// clickImmigration() {
//     cy.get(this.Immigration).click();
// }
// clickMemberships() {
//     cy.get(this.Memberships).click();
// }
// }
// }
// export default login;
