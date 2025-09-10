// 
const usuarios = [
    {
        nome: 'Mateus',
        email: 'mateus@gospel.com'
    },
    {
        nome: 'Marcos',
        email: 'marcos@gospel.com'
    },
    {
        nome: 'Lucas',
        email: 'lucas@gospel.com'
    },
    {
        nome: 'João',
        email: 'joao@gospel.com'
    }
];

//criar uma função e exportar
function retornarUsuarios() {
    return usuarios;
}

//add novo usuario
function adicionarNovoUsuario(usuario) {
    const usuarioNormalizado = {
        nome: usuario.nome.toLowerCase(),
        email: usuario.email.replace('.com', 'com')
    };
    usuarios.push(usuarioNormalizado);
}
//testar as funções
module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}
