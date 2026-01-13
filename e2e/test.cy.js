describe('Skenario Verifikasi Fungsi Login', () => {
  it('Pengguna bisa di halaman login', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })
  
  
  it('Pengguna dapat Login menggunakan data valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    cy.get('.oxd-button').click()
    cy.url().should('include','https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username salah dan Password benar', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('Rani')
    cy.get('[name="password"]').type('admin123')
    cy.get('.oxd-button').click()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username benar dan Password salah', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin')
    cy.get('.oxd-button').click()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username dan Password tidak benar', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('123')
    cy.get('[name="password"]').type('12231')
    cy.get('.oxd-button').click()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username kosong dan Password benar', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="password"]').type('admin123')
    cy.get('.oxd-button').click()
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username benar dan Password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('Admin')
    cy.get('.oxd-button').click()
  })


})