import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Usuario {
  nome: string;
  email: string;
  senha: string;
  aceitouPrivacidade: boolean;
  aceitouPromocoes: boolean;
}

@Component({
  selector: 'app-minha-conta',
  templateUrl: './minha-conta.component.html',
  styleUrls: ['./minha-conta.component.css'],
})
export class MinhaContaComponent implements OnInit {
  nome: string = '';
  email: string = '';
  senha: string = '';

  aceitaPromocoes: boolean = false;

  // Guarda o e-mail original do usuário
  emailOriginal: string = '';

  constructor(
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    // Recupera o usuário logado
    const dadosLogados = localStorage.getItem('usuarioLogado');

    if (!dadosLogados) {
      this.router.navigate(['/login']);
      return;
    }

    const usuarioLogado = JSON.parse(dadosLogados);

    // Recupera todos os usuários
    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]',
    );

    // Localiza o usuário atual
    const usuario = usuarios.find((u) => u.email === usuarioLogado.email);

    if (!usuario) {
      this.snackBar.open('Não foi possível localizar sua conta.', 'Fechar', {
        duration: 3000,
      });

      this.router.navigate(['/login']);
      return;
    }

    // Preenche os campos automaticamente
    this.nome = usuario.nome;
    this.email = usuario.email;
    this.senha = usuario.senha;
    this.aceitaPromocoes = usuario.aceitouPromocoes;

    this.emailOriginal = usuario.email;
  }

  // Salvar alterações
  salvarAlteracoes(): void {
    // Validação dos campos
    if (
      !this.nome.trim() ||
      this.nome.trim().length < 3 ||
      !this.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim()) ||
      !this.senha ||
      this.senha.length < 6
    ) {
      this.snackBar.open(
        'Verifique os dados preenchidos. A senha deve ter pelo menos 6 caracteres.',
        'Fechar',
        { duration: 3000 },
      );

      return;
    }

    // Recupera os usuários cadastrados
    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]',
    );

    const novoEmail = this.email.trim().toLowerCase();

    // Verifica se o e-mail pertence a outro usuário
    const emailExiste = usuarios.some(
      (usuario) =>
        usuario.email.toLowerCase() === novoEmail &&
        usuario.email !== this.emailOriginal,
    );

    if (emailExiste) {
      this.snackBar.open('Este e-mail já está cadastrado!', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Localiza o usuário atual
    const indice = usuarios.findIndex(
      (usuario) => usuario.email === this.emailOriginal,
    );

    if (indice === -1) {
      this.snackBar.open('Usuário não encontrado!', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Atualiza os dados do usuário
    usuarios[indice] = {
      ...usuarios[indice],
      nome: this.nome.trim(),
      email: novoEmail,
      senha: this.senha,
      aceitouPromocoes: this.aceitaPromocoes,
    };

    // Salva a lista atualizada
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    // Atualiza os dados do usuário logado
    localStorage.setItem(
      'usuarioLogado',
      JSON.stringify({
        nome: usuarios[indice].nome,
        email: usuarios[indice].email,
      }),
    );

    this.emailOriginal = novoEmail;

    this.snackBar.open('Seus dados foram atualizados com sucesso!', 'Fechar', {
      duration: 3000,
    });
  }

  // Sair da conta
  sairDaConta(): void {
    localStorage.removeItem('usuarioLogado');

    this.snackBar.open('Você saiu da sua conta.', 'Fechar', { duration: 2000 });

    this.router.navigate(['/login']);
  }

  // Excluir conta
  excluirConta(): void {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir sua conta? Essa ação não poderá ser desfeita.',
    );

    if (!confirmar) {
      return;
    }

    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]',
    );

    // Remove somente o usuário atual
    const usuariosAtualizados = usuarios.filter(
      (usuario) => usuario.email !== this.emailOriginal,
    );

    localStorage.setItem('usuarios', JSON.stringify(usuariosAtualizados));

    localStorage.removeItem('usuarioLogado');

    this.snackBar.open('Sua conta foi excluída com sucesso!', 'Fechar', {
      duration: 3000,
    });

    this.router.navigate(['/login']);
  }
}
// Falta arrumar minha conta tem mostrar para usuario primeiro a senha atual e depois permitir alterar

 /* Observação: para trabalho fiticio  login de usuários e senha  pode usar o localStorage.
Para uma aplicação real deve ser armazenadas informações de usuário num banco de dados com hash para maior segurança no backend... */