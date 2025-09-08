const usuarios = ['matheus', 'marcos', 'lucas', 'joão'];

//criar uma função e exportar
function retornarUsuarios() {
    return usuarios;
}

//add novo usuario
function adicionarNovoUsuario(nome) {
    usuarios.push(nome);
}
//testar as funções
module.exports = {
    retornarUsuarios,
    adicionarNovoUsuario
}
