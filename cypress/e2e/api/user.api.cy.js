
describe('API - Usuários', () => {

    it('Deve listar usuários com sucesso', () => {
        cy.request({
            method: 'GET',
            url: 'http://localhost:8400/api/user'
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.be.an('array')
        })
    })

    // Teste mantido apenas como referência.
    // Atualmente falha devido a bug conhecido documentado no relatório.
    it('Deve criar um usuário com dados válidos', () => {
        cy.request({
            method: 'POST',
            url: 'http://localhost:8400/api/user/create',
            body: {
                name: 'Usuário API',
                'e-mail': 'usuario.api@empresa.com',
                companies: ['Empresa 1']
            }
        }).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('id')
            expect(response.body.name).to.eq('Usuário API')
        })
    })

    it('Não deve criar usuário com payload conforme documentação da API (bug conhecido)', () => {
        cy.request({
            method: 'POST',
            url: 'http://localhost:8400/api/user/create',
            failOnStatusCode: false,
            body: {
                name: 'Usuário API',
                'e-mail': 'usuario.api@empresa.com',
                companies: ['Empresa 1']
            }
        }).then((response) => {
            expect(response.status).to.eq(400)
            expect(response.body).to.have.property('message', 'invalid data!')
        })
    })

    it('Deve buscar um usuário pelo ID', () => {
        cy.request({
            method: 'GET',
            url: 'http://localhost:8400/api/user'
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.be.an('array')

            if (response.body.length === 0) {
                cy.log('Nenhum usuário encontrado')
                return
            }

            const userId = response.body[0].id_user

            cy.request({
                method: 'GET',
                url: `http://localhost:8400/api/user/${userId}`
            }).then((userResponse) => {
                expect(userResponse.status).to.eq(200)
                expect(userResponse.body).to.have.property('id_user', userId)
            })
        })
    })

    it('Não deve buscar usuário com ID inexistente', () => {
        cy.request({
            method: 'GET',
            url: 'http://localhost:8400/api/user/999999',
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.be.oneOf([400, 404, 500])
        })
    })

    it('Deve excluir um usuário existente', () => {
        cy.request({
            method: 'GET',
            url: 'http://localhost:8400/api/user'
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.be.an('array')

            if (response.body.length === 0) {
                cy.log('Nenhum usuário disponível para exclusão')
                return
            }

            const userId = response.body[0].id_user

            cy.request({
                method: 'DELETE',
                url: `http://localhost:8400/api/user/${userId}/delete`,
                failOnStatusCode: false
            }).then((deleteResponse) => {
                expect(deleteResponse.status).to.eq(200)
            })
        })
    })

    it('Deve tentar atualizar um usuário existente via API', () => {
        cy.request({
            method: 'GET',
            url: 'http://localhost:8400/api/user'
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.be.an('array')

            if (response.body.length === 0) {
                cy.log('Nenhum usuário disponível para atualização')
                return
            }

            const userId = response.body[0].id_user

            cy.request({
                method: 'PATCH',
                url: `http://localhost:8400/api/user/${userId}/update`,
                failOnStatusCode: false,
                body: {
                    name: 'Usuário Atualizado API'
                }
            }).then(() => {

                cy.request({
                    method: 'GET',
                    url: `http://localhost:8400/api/user/${userId}`,
                    failOnStatusCode: false
                }).then((getResponse) => {
                    expect(getResponse.body.name).to.not.eq('Usuário Atualizado API')
                })

            })
        })
    })

})

