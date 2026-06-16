# 🚗 App Gestão de Veículos

Aplicativo mobile desenvolvido em React Native para o gerenciamento e listagem de veículos. O projeto permite realizar operações completas de CRUD (Create, Read, Update, Delete) consumindo uma API REST simulada com JSON Server. 

Este projeto foi desenvolvido como requisito de avaliação (Fase 4).

## 🛠️ Tecnologias Utilizadas

* **React Native & Expo:** Construção da interface mobile.
* **React Navigation (Native Stack):** Gerenciamento de rotas e navegação entre telas.
* **Axios:** Cliente HTTP para comunicação e requisições à API.
* **JSON Server:** Simulação de um banco de dados e back-end RESTful.

## 📱 Funcionalidades

* **Read:** Listagem de todos os veículos cadastrados na tela inicial (usando `FlatList`).
* **Create:** Cadastro de novos veículos com validação de campos obrigatórios.
* **Details:** Visualização detalhada das informações de um veículo específico.
* **Update:** Edição de dados de veículos já existentes.
* **Delete:** Exclusão de registros do banco de dados.

---

## 🚀 Como executar o projeto localmente

Para rodar este projeto em sua máquina, será necessário configurar o back-end simulado (JSON Server) e, em seguida, iniciar o aplicativo alterando o IP de conexão.

### 1. Preparando a API (JSON Server)
Como o banco de dados é simulado localmente, você precisará iniciar o JSON Server em uma pasta separada do aplicativo.

Abra o terminal, crie uma pasta e instale o pacote:
```bash
mkdir api-veiculos
cd api-veiculos
npm init -y
npm install json-server
```

Crie um arquivo chamado `db.json` com a seguinte estrutura inicial:
```json
{
  "veiculos": [
    {
      "id": "1",
      "placa": "ABC1D23",
      "marca": "Fiat",
      "modelo": "Argo 1.0",
      "ano": "2025",
      "cor": "Prata"
    }
  ]
}
```

Inicie o servidor utilizando o **seu endereço IPv4 local** (substitua `SEU_IP_LOCAL` pelo seu IP):
```bash
npx json-server --watch db.json --host SEU_IP_LOCAL --port 3000
```
*(Mantenha este terminal aberto)*.

### 2. Preparando o Aplicativo
Clone este repositório e acesse a pasta do projeto:
```bash
git clone [https://github.com/heltonrsnet-cpu/app-veiculos.git](https://github.com/heltonrsnet-cpu/app-veiculos.git)
cd app-veiculos
```

Instale as dependências:
```bash
npm install
```

### 3. Configurando a Conexão (Axios)
Para que o aplicativo consiga acessar os dados, é necessário apontar para o servidor que você acabou de criar.
Abra o arquivo localizado em `src/services/api.js` e altere a `baseURL` inserindo o mesmo IP utilizado no passo 1:
```JavaScript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://SEU_IP_LOCAL:3000',
});

export default api;
```

### 4. Iniciando o App
Rode o comando abaixo para iniciar o empacotador do Expo (limpando o cache para evitar conflitos de versão):
```bash
npx expo start -c
```

Escaneie o QR Code gerado no terminal utilizando o aplicativo **Expo Go** em seu dispositivo móvel, ou pressione `a` no terminal para abrir em um emulador Android.
