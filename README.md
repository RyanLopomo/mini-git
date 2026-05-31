# MiniGit

Um mini Git funcional feito em Node.js.

## Funcionalidades

- `init`
- `add`
- `commit`
- `status`
- `log`
- `diff`

## Instalação local

```bash
npm install
npm link
```

Depois disso, você poderá usar:

```bash
minigit init
minigit add arquivo.txt
minigit commit -m "primeiro commit"
minigit status
minigit log
minigit diff
```

## Teste rápido

```bash
minigit init
echo "Olá mundo" > teste.txt
minigit add teste.txt
minigit commit -m "primeiro commit"

echo "Olá MiniGit" > teste.txt
minigit diff
```
