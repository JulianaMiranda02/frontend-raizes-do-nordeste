import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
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
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  
  esconderSenha = true;

  formulario = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  entrar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();

      this.snackBar.open('Informe seu e-mail e sua senha.', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    const email = this.formulario.value.email!.trim().toLowerCase();

    const senha = this.formulario.value.senha!;

    // Recupera os usuários cadastrados
    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]',
    );

    // Verifica e-mail e senha
    const usuarioEncontrado = usuarios.find(
      (usuario) =>
        usuario.email.toLowerCase() === email && usuario.senha === senha,
    );

    if (!usuarioEncontrado) {
      this.snackBar.open('E-mail ou senha incorretos!', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Salva os dados do usuário que entrou
    localStorage.setItem(
      'usuarioLogado',
      JSON.stringify({
        nome: usuarioEncontrado.nome,
        email: usuarioEncontrado.email,
      }),
    );

    this.snackBar.open('Login realizado com sucesso!', 'Fechar', {
      duration: 2000,
    });

    // Direciona para o cardápio
    this.router.navigate(['/cardapio']);
  }
}

// Falta colocar opção esqueceu senha para o usuário
