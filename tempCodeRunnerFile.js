const fs = require('fs');
const path = require('path');

// Caminho da pasta e arquivo
const pasta = path.join(__dirname, 'registros');
const caminhoArquivo = path.join(pasta, 'atendimentos.txt');

// Cria a pasta se não existir
if (!fs.existsSync(pasta)) {
    fs.mkdirSync(pasta);
}

// Adiciona novos atendimentos (sem apagar)
fs.appendFileSync(caminhoArquivo, 'Cliente: Felipe | Serviço: Driver\n');
fs.appendFileSync(caminhoArquivo, 'Cliente: Gabriela | Serviço: Backup\n');
fs.appendFileSync(caminhoArquivo, 'Cliente: Hugo | Serviço: Rede\n');

// Lê e mostra o histórico
const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');

console.log('Histórico de atendimentos:');
console.log(conteudo);