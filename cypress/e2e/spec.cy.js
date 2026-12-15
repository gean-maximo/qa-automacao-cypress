describe('Testes de cadastro de usuários', () => {
  it('Deve acessar a página de cadastro', () => {
    cy.visit('http://127.0.0.1:5500/qa-cadastro-usuarios/index.html')
     
    cy.get('#nome').should('be.visible')
    cy.get('#nome').type('Gean QA')
      
    cy.get('#email').type('gean.qa@teste.com')
    cy.get('#senha').type('123456')

    cy.get('button[type="submit"]').click()

    cy.get('#mensagem')
      .should('contain.text', 'Cadastro realizado com sucesso!')
  })    

  it('A senha deve ter no minimo 6 caracteres', () => {
    cy.visit('http://127.0.0.1:5500/qa-cadastro-usuarios/index.html')

    cy.get('#nome').should('be.visible')
    cy.get('#nome').type('Maximo QA')

    cy.get('#email').type('maximo.qa@teste.com')
    cy.get('#senha').clear().type('12345')

    cy.get('button[type="submit"]').click()

    cy.get('#mensagem')
       .should('contain.text', 'A senha precisa ter no minimo 6 caracteres')
      })

    it('Deve invalidar cadastro com e-mail já existente', () => {
      cy.visit('http://127.0.0.1:5500/qa-cadastro-usuarios/index.html')

      cy.get('#nome').should('be.visible')
      cy.get('#nome').type('Maximo QA')

      cy.get('#email').type('maximo@email.com')
      cy.get('#senha').type('123456')

      cy.get('button[type="submit"]').click()

      cy.get('#mensagem')
        .should('contain.text', 'Este e-mail já está cadastrado!')
    })
    
    it('Deve impedir cadastro com campos obrigatórios vazios', () => {
      cy.visit('http://127.0.0.1:5500/qa-cadastro-usuarios/index.html')

      cy.get('button[type="submit"]').click()

      cy.get('#mensagem')
        .should('contain.text', 'Preencha todos os campos!')
    })

    it('Deve impedir cadastro com e-mail inválido', () => {
      cy.visit('http://127.0.0.1:5500/qa-cadastro-usuarios/index.html')

      cy.get('#nome').type('Gean QA')
      cy.get('#email').type('gean.com')
      cy.get('#senha').type('123456')
      
      cy.get('button[type="submit"]').click()

      cy.get('#email').then(($email) => {
        expect($email[0].checkValidity()).to.be.false
      }) 
    })


})