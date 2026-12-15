import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmarExclusaoComponent } from '../confirmar-exclusao/confirmar-exclusao.component';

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

  senhaAtual: string = '';
  novaSenha: string = '';
  esconderSenha: boolean = true;
  esconderSenhaAtual: boolean = true;

  aceitaPromocoes: boolean = false;

  // Guarda o e-mail original do usuário
  emailOriginal: string = '';

  constructor(
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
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
    this.senhaAtual = usuario.senha;
    this.novaSenha = '';
    this.aceitaPromocoes = usuario.aceitouPromocoes ?? false;

    this.emailOriginal = usuario.email;
  }

  // Salvar alterações
  salvarAlteracoes(): void {
    // Validação dos campos pessoais
    if (
      !this.nome.trim() ||
      this.nome.trim().length < 3 ||
      !this.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())
    ) {
      this.snackBar.open('Verifique seu nome e e-mail.', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Valida a nova senha somente se foi preenchida
    if (this.novaSenha.trim() !== '' && this.novaSenha.length < 6) {
      this.snackBar.open(
        'A nova senha deve ter pelo menos 6 caracteres.',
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
        usuario.email.toLowerCase() !== this.emailOriginal.toLowerCase(),
    );

    if (emailExiste) {
      this.snackBar.open('Este e-mail já está cadastrado!', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Localiza o usuário atual
    const indice = usuarios.findIndex(
      (usuario) =>
        usuario.email.toLowerCase() === this.emailOriginal.toLowerCase(),
    );

    if (indice === -1) {
      this.snackBar.open('Usuário não encontrado!', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Define qual senha será salva
    const senhaParaSalvar =
      this.novaSenha.trim() !== '' ? this.novaSenha : this.senhaAtual;

    // Atualiza os dados do usuário
    usuarios[indice] = {
      ...usuarios[indice],
      nome: this.nome.trim(),
      email: novoEmail,
      senha: senhaParaSalvar,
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

    // Atualiza os dados da tela
    this.senhaAtual = senhaParaSalvar;
    this.novaSenha = '';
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

  // Abrir modal para confirmar exclusão
  excluirConta(): void {
    const dialogRef = this.dialog.open(ConfirmarExclusaoComponent, {
      width: '350px',
      autoFocus: 'first-tabbable',
      restoreFocus: true,
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado === true) {
        this.confirmarExclusao();
      }
    });
  }

  // Excluir conta após confirmação
  confirmarExclusao(): void {
    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]',
    );

    // Remove somente o usuário atual
    const usuariosAtualizados = usuarios.filter(
      (usuario) =>
        usuario.email.toLowerCase() !== this.emailOriginal.toLowerCase(),
    );

    localStorage.setItem('usuarios', JSON.stringify(usuariosAtualizados));

    localStorage.removeItem('usuarioLogado');

    this.snackBar.open('Sua conta foi excluída com sucesso!', 'Fechar', {
      duration: 3000,
    });

    this.router.navigate(['/login']);
  }
}

/* Observação: para trabalho fiticio  login de usuários e senha  pode usar o localStorage.
Para uma aplicação real deve ser armazenadas informações de usuário num banco de dados com hash para maior segurança no backend... */
