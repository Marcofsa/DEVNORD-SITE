# Dev Nord

[Acessar o site da Dev Nord](https://marcofsa.github.io/DEVNORD-SITE/)

Site da consultoria Dev Nord, desenvolvido com React, TypeScript, Vite e Node.js.

## Requisitos

Node.js 20.19+ ou 22.12+ e npm.

## Desenvolvimento

    npm install
    npm run dev

Abra o endereço local exibido pelo Vite.

## Produção com Node.js

    npm run build
    npm start

Abra http://localhost:3000. A variável de ambiente PORT permite alterar a porta.
O endpoint /api/health retorna o estado do servidor.

## Estrutura

- src/ contém os componentes React e os estilos.
- public/ contém a logo e as ilustrações.
- server/ contém o servidor HTTP Node.js.
- dist/ é gerado pelo comando de compilação.

O formulário prepara uma mensagem no aplicativo de e-mail do visitante para devnord.consultoria@gmail.com. O servidor não envia e-mails nem armazena os dados do formulário.

Para hospedagem estática, publique o conteúdo de dist/ após a compilação.
