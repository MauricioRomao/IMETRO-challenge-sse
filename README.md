# 🚀 Desafio Escolar: Chat em Tempo Real com SSE (IMETRO)

Este projeto é uma aplicação de chat em tempo real desenvolvida como um desafio académico na **Universidade IMETRO (Instituto Superior Politécnico Metropolitano de Angola)**. O objetivo principal é demonstrar o domínio de arquiteturas assíncronas e comunicação unidirecional eficiente em servidores web modernos utilizando **Next.js 15+ (App Router)** e **Server-Sent Events (SSE)**.

---

## 🧐 O que é e Como Funciona o SSE (Server-Sent Events)?

O **Server-Sent Events (SSE)** é uma tecnologia nativa da Web (padronizada no HTML5) que permite que um servidor envie dados para o navegador em tempo real de forma **unidirecional** através de uma única ligação HTTP persistente.

### A Diferença com Outras Tecnologias:
*   **HTTP Polling Comum**: O cliente pergunta ao servidor a cada X segundos: *"Há mensagens novas?"*. Isto gera centenas de requisições inúteis, sobrecarrega o servidor e gasta bateria/dados móveis.
*   **WebSockets**: Cria uma ligação bidirecional complexa (Cliente ⇆ Servidor). Excelente para jogos, mas pesado e exagerado se o cliente só precisa de escutar dados.
*   **SSE (A Escolha Otimizada)**: O cliente abre um "cano" com o servidor apenas uma vez. O cliente envia mensagens por requisições `POST` normais, e o servidor usa esse "cano" aberto para empurrar as atualizações para toda a gente instantaneamente. Corre sobre HTTP convencional, passa por firewalls sem problemas e tem **reconexão automática nativa**.

### Fluxo da Aplicação:
1.  **Conexão (`GET /api/chat/stream`)**: O cliente inicia o `EventSource`. O servidor Next.js responde com o cabeçalho `text/event-stream` e mantém o canal aberto.
2.  **Envio (`POST /api/chat/enviar`)**: Um utilizador envia uma mensagem através de um formulário normal.
3.  **Disparo (`EventEmitter`)**: O backend capta a nova mensagem e avisa o gestor de streams.
4.  **Transmissão (SSE)**: O servidor empurra a mensagem por todas as conexões ativas simultaneamente.

---

## 🛠️ Tecnologias Utilizadas

*   **Next.js 15+** (Framework Fullstack)
*   **React** (Client Components, Hooks como `useEffect` e `useRef`)
*   **TypeScript** (Segurança e tipagem estrita)
*   **Node.js Events API** (`EventEmitter` global para sincronização em memória)

---

## 🚀 Como Executar o Projeto Localmente

1.  **Clonar o Repositório**:
    ```bash
    git clone <url-do-seu-repositorio>
    cd <nome-da-pasta>
    ```

2.  **Instalar as Dependências**:
    ```bash
    npm install
    ```

3.  **Limpar a Cache do Turbopack (Recomendado para evitar 404/500 locais)**:
    ```bash
    rm -rf .next
    ```

4.  **Iniciar o Servidor de Desenvolvimento**:
    ```bash
    npm run dev
    ```

5.  **Aceder à Aplicação**:
    Abra o seu navegador em [http://localhost:3000](http://localhost:3000).
