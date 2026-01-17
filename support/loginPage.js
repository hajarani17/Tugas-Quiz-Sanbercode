class loginPage{
    visit(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    inputUsername(username){
        cy.get('[name="username"]').type(username)
    }
    inputPassword(password){
        cy.get('[name="password"]').type(password)
    }
    loginButton(){
        cy.get('.oxd-button').click()
    }
    asssertionLogin(){
        cy.url().should('include','https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    }
}
export default new loginPage()