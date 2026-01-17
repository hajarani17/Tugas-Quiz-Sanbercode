describe('Skenario Verifikasi Fungsi Login', () => {
  it('Pengguna dapat Login menggunakan data valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/dashboard/employees/action-summary').as('actionSummary');
    cy.get('.oxd-button').click()
    cy.wait('@actionSummary');

    cy.url().should('include','https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username salah dan Password benar', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('Rani')
    cy.get('[name="password"]').type('admin123')
    
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('messages');
    cy.get('.oxd-button').click()
    cy.wait('@messages');

  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username benar dan Password salah', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin')
    
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('messages');
    cy.get('.oxd-button').click()
    cy.wait('@messages');

  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username dan Password tidak benar', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.get('[name="username"]').type('123')
    cy.get('[name="password"]').type('12231')

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('messages');
    cy.get('.oxd-button').click()
    cy.wait('@messages');

  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username kosong dan Password benar', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="password"]').type('admin123')
    
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('messages');
    cy.get('.oxd-button').click()
    cy.wait('@messages');

  })


  it('Pengguna tidak dapat Login menggunakan data invalid dengan Username benar dan Password kosong', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    
    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('messages');
    cy.get('.oxd-button').click()
    cy.wait('@messages');
  })

})