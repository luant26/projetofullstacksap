# Projeto Full Stack - Integração Simulada com SAP

Este projeto foi desenvolvido como parte de um teste prático para a vaga de Analista de Sistemas 

Tecnologias Utilizadas

# Backend
Node.js + Express
PostgreSQL
pg (client PostgreSQL)

# Frontend
React

# Banco de Dados
- PostgreSQL
- Scripts SQL: `OCRD.sql`, `OITM.sql` (simulação)

# Instalação e Execução Local

# 1. Pré-requisitos

- Node.js versão 18 ou superior
- PostgreSQL

# 2. Banco de Dados

1. Acesse o pgAdmin4
2. Crie um banco com o nome que preferir
3. Execute os arquivos que estão na pasta script (OCRD.ssql e OITM.sql)

# 4. Backend
cd backend
npm install

Crie um arquivo na raiz da pasta backend .env com o seguinte conteúdo:

PORT=5000
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=seu_database

Inicie o servidor:

npm run dev

A API estará disponível em: `http://localhost:5000`

# 5. Frontend

cd frontend
npm install
npm run dev

A aplicação funcionará em: `http://localhost:5173`

# 6. Utilização
Tabela PN - Lista os usuários cadastrados, ao clicar nela você consegue visualizar todos usuários, filtrar, editar e remover
Adicionar PN - Você pode adicionar novos usários especificando seu tipo, seu código e seu nome mas atenção porque não é possível criar usuários com mesmo código
Tabela Item - Lista os itens cadastrados, ao clicar será possível visualizar todos os itens, filtra-los, editar e remover
Adicionar Item - Você pode adicionar um novo item de forma parecida com o usuário especificando seu código, nome e quantidade (A quantidade pode ser 0 pois você pode cadastrar e não ter estoque e depois só alimentar, mas também não pode cadastrar um item com mesmo código).

# Agradecimentos
Agradeço a oportunidade de prosseguir no processo seletivo e espero que o projeto testado tenha sido satisfatório ao usuário.
