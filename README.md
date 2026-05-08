# 🏛️ Whitmore Emporium

> "Lamento, senhor(a). O acesso aos aposentos gerenciais é estritamente reservado aos mordomos autorizados."

O **Whitmore Emporium** é uma plataforma de e-commerce de jogos de alta fidelidade, desenvolvida com uma estética vitoriana e inspirada na elegância do serviço de governança clássico. O projeto demonstra a implementação de um sistema completo (Full Stack) utilizando tecnologias modernas de front-end e integração em tempo real com serviços de nuvem.

🔗 **Acesse o Emporium aqui:** [https://whitmore-emporium.web.app](https://whitmore-emporium.web.app)

---

## 📸 Demonstração

| Vitrine Principal | Detalhes do Título |
|---|---|
| ![Home Page](https://github.com/Whilg/Whitmore-Emporium/blob/main/Home%20page.png?raw=true) | ![Game Details](https://github.com/Whilg/Whitmore-Emporium/blob/main/Game%20details.png?raw=true) |

| Painel Administrativo | Perfil do Usuário |
|---|---|
| ![Admin Panel](https://github.com/Whilg/Whitmore-Emporium/blob/main/Admin%20panel.png?raw=true) | ![User Profile](https://github.com/Whilg/Whitmore-Emporium/blob/main/User%20Profile.png?raw=true) |

---

## ✨ Funcionalidades Principais

### 👤 Para Clientes (Hóspedes)
* **Autenticação Segura:** Login e registro via Firebase Auth.
* **Vitrine Dinâmica:** Carrossel de destaques e catálogo completo sincronizado em tempo real.
* **Gestão de Desejos:** Adicione ou remova títulos da sua "Lista de Desejos" pessoal (persistência na nuvem).
* **Carrinho & Checkout:** Sistema de simulação de compra com verificação de segurança (Proxy Pattern).
* **Edição de Perfil:** Personalização de Nickname e Retrato (Avatar) via URL.

### 🎩 Para Administradores (Mordomos)
* **Controle de Acesso (RBAC):** Rotas protegidas por Guards que verificam o cargo `isAdmin` no Firestore.
* **Gestão de Inventário (CRUD):** * Cadastrar novos jogos com requisitos técnicos detalhados.
    * Editar informações de títulos existentes diretamente pela vitrine.
* **Segurança Robusta:** Regras de segurança no Firestore garantem que apenas administradores autenticados modifiquem o catálogo global.

---

## 🛠️ Tecnologias Utilizadas

* **Framework:** [Angular 21](https://angular.dev/) (Utilizando a nova API de **Signals** e **Computed** para reatividade).
* **Banco de Dados:** **Cloud Firestore** (NoSQL em tempo real).
* **Autenticação:** **Firebase Auth**.
* **Hospedagem:** **Firebase Hosting**.
* **Estilização:** CSS3 Moderno (Variáveis, Flexbox e Grid).
* **Linguagem:** TypeScript.

---

## 🚀 Como Executar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/SeuUsuario/whitmore-emporium.git](https://github.com/SeuUsuario/whitmore-emporium.git)
Instale as dependências:

Bash
npm install
Configure o Firebase:
Crie um projeto no console do Firebase e adicione suas chaves no arquivo src/app/app.config.ts.

Inicie o servidor de desenvolvimento:

Bash
ng serve
Acesse http://localhost:4200 no seu navegador.

## 📝 Licença
Este projeto foi desenvolvido para fins acadêmicos e de portfólio. Sinta-se à vontade para explorar e aprender com o código.

Desenvolvido por Wilson Conectando a elegância do passado com a tecnologia do futuro.
