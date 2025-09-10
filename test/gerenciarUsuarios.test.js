const { retornarUsuarios, adicionarNovoUsuario } = require('../src/gerenciarUsuarios');
const { expect } = require('chai');

describe('Testar as Funções de Gestão de Usuários', function () {
    it ('Validar que posso adicionar um novo nome de usuário na lista' , function () {

        // 1 Adicionar um novo nome na lista de usuários
        adicionarNovoUsuario({
        nome: 'Maria',
        email: 'maria@gospel.com'
    });

        // 2 Retornas a lista de usuários na caixa lista de usuarios
        const listaDeUsuarios = retornarUsuarios();
        // 3 Comparar se o novo  nome está no fim da lista
        //expect(listaDeUsuarios.at(-1).nome).to.equal('Maria');
        //expect(listaDeUsuarios.at(-1).email).to.equal('maria@gospel.com');
        expect(listaDeUsuarios.at(-1)).to.eql({
	        nome: 'maria',
	        email: 'maria@gospelcom'
        });    

    });
});
 