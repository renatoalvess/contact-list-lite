class Contato {
    constructor(nome, email, telefone) {
        this.nome = this.validarNome(nome);
        this.email = this.validarEmail(email);
        this.telefone = this.validarTelefone(telefone);
    }

    validarNome(nome) {
        if (!nome || nome.trim() === '') {
            throw new Error('Nome é obrigatório.');
        }
        return nome.trim();
    }

    validarEmail(email) {
        if (!email || !email.includes('@')) {
            throw new Error('E-mail inválido.');
        }
        return email.toLowerCase();
    }

    validarTelefone(telefone) {
    if (!telefone || telefone.length < 10) {
        throw new Error('Telefone inválido. Formato esperado: (xx) xxxxx-xxxx ou xxxxx-xxxx.');
    }
    return telefone.trim();
}

    // Getters para acessar os valores
    getNome() {
        return this.nome;
    }

    getEmail() {
        return this.email;
    }

    getTelefone() {
        return this.telefone;
    }

    // Método para converter o objeto em um formato serializável
    toJson() {
        return {
            nome: this.nome,
            email: this.email,
            telefone: this.telefone
        };
    }
}

// Elementos do DOM
const form = document.getElementById('contact-form');
const contactNameInput = document.getElementById('contact-name');
const contactEmailInput = document.getElementById('contact-email');
const contactPhoneInput = document.getElementById('contact-phone');
const contactTableBody = document.querySelector('#contact-table tbody');

let contatos = [];

// Funções

// Renderiza a tabela de contatos
function renderizarTabela() {
    contactTableBody.innerHTML = '';
    if (contatos.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `<td colspan="4" style="text-align: center;">Nenhum contato cadastrado.</td>`;
        contactTableBody.appendChild(emptyRow);
        return;
    }

    contatos.forEach((contato, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contato.getNome()}</td>
            <td>${contato.getEmail()}</td>
            <td>${contato.getTelefone()}</td>
            <td><button class="delete-btn" data-index="${index}">Remover</button></td>
        `;
        contactTableBody.appendChild(row);
    });
}

// Adiciona um novo contato
function adicionarContato(nome, email, telefone) {
    try {
        const novoContato = new Contato(nome, email, telefone);
        contatos.push(novoContato);
        salvarContatos();
        renderizarTabela();
        form.reset();
    } catch (e) {
        alert('Erro ao adicionar contato: ' + e.message);
    }
}

// Remove um contato
function removerContato(index) {
    if (confirm('Tem certeza que deseja remover este contato?')) {
        contatos.splice(index, 1);
        salvarContatos();
        renderizarTabela();
    }
}

// Carrega a lista de contatos do LocalStorage
function carregarContatos() {
    const contatosSalvos = localStorage.getItem('contatos');
    if (contatosSalvos) {
        const parsedContatos = JSON.parse(contatosSalvos);
        contatos = parsedContatos.map(c => new Contato(c.nome, c.email, c.telefone));
    }
    renderizarTabela();
}


// Salva a lista de contatos no LocalStorage
function salvarContatos() {
    localStorage.setItem('contatos', JSON.stringify(contatos.map(c => c.toJson())));
}


// Event Listeners

// Evento de submissão do formulário
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = contactNameInput.value;
    const email = contactEmailInput.value;
    const telefone = contactPhoneInput.value;

    adicionarContato(nome, email, telefone);
});

// Evento de clique na tabela para remover contatos
contactTableBody.addEventListener('click', (event) => {
    if (event.target.classList.contains('delete-btn')) {
        const index = event.target.dataset.index;
        removerContato(index);
    }
});

// Carrega os contatos quando a página é carregada
document.addEventListener('DOMContentLoaded', carregarContatos);