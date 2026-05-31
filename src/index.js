const init = require("./commands/init");
const add = require("./commands/add");
const commit = require("./commands/commit");
const log = require("./commands/log");
const status = require("./commands/status");
const diff = require("./commands/diff");

function help() {
  console.log(`MiniGit - comandos disponíveis:

  minigit init
    Inicia um repositório MiniGit.

  minigit add arquivo1 arquivo2
    Adiciona arquivos ao stage.

  minigit add .
    Adiciona todos os arquivos do diretório atual.

  minigit commit -m "mensagem"
    Cria um commit com os arquivos adicionados.

  minigit log
    Mostra o histórico de commits.

  minigit status
    Mostra arquivos no stage, modificados e deletados.

  minigit diff
    Mostra diferenças entre o estado atual e o último commit.

  minigit diff arquivo
    Mostra diferenças de um arquivo específico.
`);
}

function run(args) {
  const [command, ...rest] = args;

  switch (command) {
    case "init":
      init();
      break;
    case "add":
      add(rest);
      break;
    case "commit":
      commit(rest);
      break;
    case "log":
      log();
      break;
    case "status":
      status();
      break;
    case "diff":
      diff(rest);
      break;
    default:
      help();
      break;
  }
}

module.exports = { run };
