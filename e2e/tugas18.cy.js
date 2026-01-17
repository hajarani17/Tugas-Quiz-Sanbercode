describe('Authorization API Test',() => {
    it('Single User', () => {
        cy.request({
            method: 'GET',
            url: 'https://reqres.in/api/users/2',
            headers: {
                
            }
        })
    })
})