# TeleGestão Web

O TeleGestão é um sistema para facilitar o dia a dia de empresas de tecnologia. A aplicação web administrativa centraliza o cadastro de clientes, o registro de ordens de serviço e o acompanhamento do trabalho técnico. As ordens abertas são gravadas pela API e ficam disponíveis para os técnicos no aplicativo mobile.

Este repositório contém o frontend web. Ele usa a API do projeto `teleGestaoBackend` e não se conecta diretamente ao banco de dados.

## Funcionalidades

- Login administrativo.
- Dashboard com resumo das ordens de serviço.
- Cadastro de clientes pessoa física e jurídica.
- Cadastro de usuários técnicos.
- Criação e consulta de ordens de serviço.
- Comunicação com a API REST usando token de autenticação.

O site administrativo aceita somente contas com perfil `ADMIN`. O aplicativo mobile dos técnicos usa o endpoint de login próprio para o app; não altere esse fluxo ao configurar o site.

## Tecnologias

- Node.js e npm.
- React 19.
- Vite 8.
- React Router 7.
- Tailwind CSS 4.

## Requisitos

- Git.
- Node.js 22.12 ou superior e npm. Essa versão atende às exigências documentadas pelo backend.
- A API do TeleGestão em execução para usar as funções que dependem de dados.
- MySQL 8 ou MariaDB para executar a API e persistir os dados.

Confira as versões instaladas:

```powershell
node --version
npm --version
git --version
```

## Estrutura do projeto

```text
teleGestaoWeb/
├── public/                 # Arquivos públicos servidos diretamente
├── src/
│   ├── assets/             # Logos e imagens importados pelo frontend
│   ├── components/         # Layout, rotas privadas e componentes reutilizáveis
│   ├── contexts/           # Estado de autenticação
│   ├── pages/              # Login, dashboard e telas administrativas
│   ├── services/api.js     # Comunicação HTTP com o backend
│   ├── App.jsx             # Rotas da aplicação
│   └── main.jsx            # Inicialização do React
├── package.json            # Dependências e comandos npm
├── package-lock.json       # Versões exatas usadas por npm ci
└── vite.config.js          # Configuração do Vite e Tailwind
```

## Instalação em outra máquina

### 1. Obtenha os projetos

Clone o repositório web e o backend, ou baixe-os da fonte usada pela sua equipe. Se forem repositórios separados, mantenha-os em pastas próprias; por exemplo:

```text
meu-projeto/
├── teleGestaoBackend/
└── teleGestaoWeb/
```

Substitua as URLs pelos endereços reais dos repositórios:

```powershell
git clone <URL_DO_REPOSITORIO_WEB> teleGestaoWeb
git clone <URL_DO_REPOSITORIO_BACKEND> teleGestaoBackend
```

### 2. Configure e inicie o backend

O frontend precisa do backend para autenticar, listar clientes e ordens e salvar novos registros. Siga o [README do backend](../teleGestaoBackend/README.md) para:

1. Instalar e iniciar MySQL ou MariaDB.
2. Criar/configurar o banco de dados.
3. Criar o arquivo `.env` do backend a partir de `.env.example` e preencher as credenciais locais.
4. Instalar as dependências do backend.
5. Aplicar as migrações do Prisma.
6. Provisionar uma conta administrativa para o ambiente local.

Com o banco configurado, os comandos principais do backend são executados na pasta `teleGestaoBackend`:

```powershell
npm ci
npx prisma migrate deploy
npm run dev
```

Mantenha esse terminal aberto. A API usa a porta `3000` por padrão. Em outro terminal, confirme que está funcionando:

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

A instalação do backend executa `prisma generate` pelo script `postinstall`. Não execute `prisma migrate reset` para iniciar o projeto: esse comando pode apagar dados locais.

#### Criar um administrador local

O login web chama `POST /api/auth/login-admin`; portanto, a conta precisa ter perfil `ADMIN`. A criação de usuários pelo site é destinada a técnicos e não cria a conta administrativa inicial.

Se estiver usando o script de desenvolvimento `scripts/criar-admin-teste.js` do backend, execute-o na pasta `teleGestaoBackend`, com os dados definidos somente no ambiente local:

```powershell
$env:TEST_ADMIN_NAME = "Administrador local"
$env:TEST_ADMIN_EMAIL = "admin@exemplo.local"
$env:TEST_ADMIN_PASSWORD = "EscolhaUmaSenhaForte"
node .\scripts\criar-admin-teste.js
Remove-Item Env:TEST_ADMIN_NAME, Env:TEST_ADMIN_EMAIL, Env:TEST_ADMIN_PASSWORD
```

O script exige uma senha com pelo menos oito caracteres e não altera uma conta que já exista com o mesmo e-mail. Use uma senha forte, não a inclua neste README e não reutilize credenciais de teste em produção. Se o script não estiver disponível na cópia do backend, siga o procedimento administrativo de provisionamento descrito pelo backend.

### 3. Instale as dependências web

Abra um novo terminal na pasta `teleGestaoWeb`:

```powershell
Set-Location 'C:\caminho\para\teleGestaoWeb'
npm ci
```

`npm ci` instala as dependências listadas no `package-lock.json` e reproduz as versões do projeto. Se o arquivo de lock não estiver disponível, verifique se está na pasta correta antes de usar `npm install`.

Não é necessário instalar React, Vite ou Tailwind separadamente; eles já estão declarados no `package.json`.

### 4. Configure o endereço da API (opcional)

Por padrão, o frontend usa:

```text
http://localhost:3000
```

Se a API estiver em outro endereço, crie `.env.local` na raiz de `teleGestaoWeb`:

```env
VITE_API_URL=http://localhost:3000
```

Troque o valor pelo endereço da API. Por exemplo, para um backend em outra máquina, use o endereço acessível dessa máquina:

```env
VITE_API_URL=http://192.168.1.25:3000
```

`VITE_API_URL` é uma configuração pública do frontend, não uma senha. Nunca coloque senhas do banco, segredos JWT ou outras credenciais em variáveis `VITE_*`, pois elas podem ser incluídas nos arquivos servidos ao navegador.

O `.gitignore` ignora arquivos `*.local`, incluindo `.env.local`. Reinicie o servidor Vite após alterar essa configuração. Para uma compilação de produção, defina `VITE_API_URL` antes de executar o build.

## Executar em desenvolvimento

Com a API em execução, abra um terminal na pasta `teleGestaoWeb`:

```powershell
npm run dev
```

O Vite mostrará o endereço local, normalmente:

```text
http://localhost:5173
```

Abra esse endereço no navegador. Mantenha os terminais do backend e do frontend abertos enquanto testa o sistema.

No PowerShell, o ciclo normal usa dois terminais:

**Terminal 1 — backend**

```powershell
Set-Location 'C:\caminho\para\teleGestaoBackend'
npm run dev
```

**Terminal 2 — frontend**

```powershell
Set-Location 'C:\caminho\para\teleGestaoWeb'
npm run dev
```

## Rotas do site

| Caminho | Página | Acesso |
| --- | --- | --- |
| `/login` | Login administrativo | Público |
| `/` | Dashboard | Administrador autenticado |
| `/cadastro-clientes` | Cadastro de clientes | Administrador autenticado |
| `/cadastro-usuarios` | Cadastro de técnicos | Administrador autenticado |
| `/ordens-servico` | Registro e consulta de ordens | Administrador autenticado |

As páginas administrativas ficam sob a proteção do `PrivateRoute`. Um técnico pode continuar usando o aplicativo mobile, mas não consegue entrar no site administrativo. O backend também deve estar em execução para que login e chamadas de dados funcionem.

## Fluxo básico para testar

1. Inicie o banco e o backend, depois confirme `/api/health`.
2. Inicie o frontend e abra `http://localhost:5173`.
3. Entre com uma conta ativa de perfil `ADMIN`.
4. Cadastre um cliente em **Cadastrar cliente**.
5. Abra **Ordens de serviço** e registre uma ordem. O número da ordem deve ser único; o cliente deve estar ativo.
6. Confirme que a ordem aparece na lista com status **Aberta**.
7. Com o app mobile configurado para acessar a mesma API e uma conta técnica válida, confirme que a ordem aberta aparece para os técnicos.

O frontend depende do contrato da API. A criação de ordens usa `POST /api/ordens`; o backend cria a ordem como aberta e o endpoint de listagem disponibiliza ordens abertas aos técnicos.

## Comandos disponíveis

Execute-os na pasta `teleGestaoWeb`:

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Serve localmente o conteúdo já compilado de `dist/`. |
| `npm run lint` | Executa ESLint no projeto. |

Não há um script `npm test` configurado neste projeto. Antes de enviar alterações, execute pelo menos:

```powershell
npm run lint
npm run build
```

Para inspecionar localmente a compilação de produção:

```powershell
npm run build
npm run preview
```

O preview normalmente fica disponível em `http://localhost:4173`. Ele serve para validação local; não substitui a configuração do servidor de produção.

## Trabalhar no código

- **Adicionar ou alterar uma página:** crie/edite o componente em `src/pages/` e registre a rota administrativa em `src/App.jsx`, dentro do grupo protegido.
- **Adicionar um item de navegação:** ajuste a lista de links em `src/components/AppLayout.jsx` usando o mesmo caminho definido em `App.jsx`.
- **Fazer chamadas à API:** reutilize as funções de `src/services/api.js`. O serviço central aplica o endereço base, envia o token salvo e trata respostas de erro.
- **Alterar autenticação:** o contexto está em `src/contexts/AuthContext.jsx`; o login web usa o endpoint administrativo, não o endpoint genérico usado pelo app técnico.
- **Adicionar imagens:** coloque-as em `src/assets/` e importe-as no componente que as utiliza.
- **Estilizar:** o projeto usa classes do Tailwind CSS 4, importado em `src/index.css`.

Use `npm ci` para instalar a partir do lockfile. Após adicionar/remover dependências, atualize e versione `package-lock.json` junto com `package.json`. Não versione `node_modules/`, `dist/`, `.env.local`, credenciais ou tokens.

## Acessar a partir de outro dispositivo na rede

Para abrir o site em outro computador ou dispositivo na mesma rede, inicie o Vite expondo o servidor:

```powershell
npm run dev -- --host 0.0.0.0
```

Configure `VITE_API_URL` com o endereço de rede do computador que executa o backend, por exemplo `http://192.168.1.25:3000`. O backend também precisa aceitar conexões pela rede; o firewall pode solicitar autorização para a porta `3000`. Não use `localhost` como endereço da API em um celular: nesse dispositivo, `localhost` aponta para o próprio celular.

## Compilação e publicação

Gere os arquivos estáticos:

```powershell
npm run build
```

O resultado fica em `dist/`. Publique o conteúdo dessa pasta em um servidor web estático e configure esse servidor para encaminhar rotas desconhecidas para `index.html` (fallback de SPA), pois o frontend usa React Router. Configure `VITE_API_URL` para o endereço HTTPS da API antes do build de produção.

Não publique o servidor Vite de desenvolvimento como substituto de um servidor de produção. A API e o banco são implantados separadamente.

## Solução de problemas

### O frontend não consegue conectar à API

- Confirme que o backend está em execução e que `http://localhost:3000/api/health` responde.
- Confira `VITE_API_URL` em `.env.local`; não adicione uma barra final obrigatória.
- Reinicie o Vite depois de alterar variáveis de ambiente.
- Se frontend e backend estiverem em máquinas diferentes, use o endereço de rede acessível do backend e confira firewall e CORS.

### O login é recusado

- Verifique se a conta existe, está ativa e tem perfil `ADMIN`.
- Confirme que o frontend está chamando o backend correto.
- Técnicos usam o login do aplicativo mobile; o login deste site é administrativo.

### Não consigo registrar uma ordem

- Cadastre primeiro um cliente ativo.
- Use um número de ordem ainda não utilizado.
- Preencha número, serviço, endereço, cliente e data agendada.
- Consulte a mensagem retornada pela API; ela informa erros de validação ou duplicidade.

### Uma rota funciona pela navegação, mas falha ao atualizar a página publicada

Configure o servidor web para servir `index.html` como fallback das rotas do React Router.

## Segurança

- Nunca versione `.env`, `.env.local`, senhas, tokens ou credenciais de banco.
- Não coloque segredos em variáveis com prefixo `VITE_`.
- Use HTTPS, credenciais fortes e configurações adequadas de banco, CORS e JWT em produção.
- O controle de acesso visual do frontend não substitui a autenticação e autorização implementadas pelo backend.
