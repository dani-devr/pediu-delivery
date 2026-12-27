# Pediu! Delivery

Aplicativo web instalável de demonstração com oito lojas fictícias e 24 pratos. A interface tem formato vertical 9:16 no computador e se adapta à altura da tela no celular.

## Como testar

Entre como visitante ou crie uma conta usando onze números fictícios e uma senha de teste. Os dados ficam no navegador. O Pix é uma simulação de cinco segundos. O QR contém apenas texto de demonstração. Nenhum pedido sai do dispositivo.

## Execução

Com Node.js e Python disponíveis, execute na raiz do projeto.

```sh
node build.cjs
python -m http.server 8080 --bind 127.0.0.1 --directory public
```

Abra http://localhost:8080. O botão Instalar solicita a instalação quando o navegador permite. No iPhone, use Compartilhar e Adicionar à Tela de Início no Safari. Para repetir o convite, abra Perfil e escolha Instalar o Pediu!.

## Publicação

No Render, use Static Site, branch `main`, comando `node build.cjs` e pasta `public`. O script transforma `worker.js` em `public/sw.js` com a versão e a lista dos arquivos do cache. Depois de uma atualização, feche as janelas abertas do aplicativo e abra novamente.

- `public/index.html` carrega os recursos locais.
- `public/app.css` e `public/app.js` contêm a interface e as regras do pedido.
- `public/manifest.webmanifest` e `public/install.js` controlam a instalação.
- `public/credits.txt` lista as fotos e licenças dos recursos de terceiros.

A autenticação local é exclusiva para demonstração. Use dados fictícios.
