import loginPage from "../support/loginPage"
import loginData from "../fixtures/loginData.json"


describe('Skenario Verifikasi Fungsi Login', () => {
  it('Pengguna dapat Login menggunakan data valid', () => {
    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('[name="username"]').type('Admin')
    // cy.get('[name="password"]').type('admin123')
    // cy.get('.oxd-button').click()
    // cy.url().should('include','https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')



    loginPage.visit()
    loginPage.inputUsername(loginData.validUsername)
    loginPage.inputPassword(loginData.validPassword)
    loginPage.loginButton()
    loginPage.asssertionLogin()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username salah dan Password benar', () => {

    loginPage.visit()
    loginPage.inputUsername(loginData.invalidUsername)
    loginPage.inputPassword(loginData.validPassword)
    loginPage.loginButton()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username benar dan Password salah', () => {

    loginPage.visit()
    loginPage.inputUsername(loginData.validUsername)
    loginPage.inputPassword(loginData.invalidPassword)
    loginPage.loginButton()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username dan Password salah', () => {

    loginPage.visit()
    loginPage.inputUsername(loginData.invalidUsername)
    loginPage.inputPassword(loginData.invalidPassword)
    loginPage.loginButton()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username kosong dan Password benar', () => {

    loginPage.visit()
    loginPage.inputPassword(loginData.validPassword)
    loginPage.loginButton()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username benar dan Password kosong', () => {

    loginPage.visit()
    loginPage.inputUsername(loginData.invalidUsername)
    loginPage.loginButton()
  })


  it('Pengguna menggunakan forgot password', () => {

    loginPage.visit()
    loginPage.loginButton()
  })

;
})