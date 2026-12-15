import { Component } from '@angular/core';
import { FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

interface Usuario {
  nome: string;
  email: string;
  senha: string;
  aceitouPrivacidade: boolean;
  aceitouPromocoes: boolean;
}

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css'],
})
export class CadastroComponent {
  esconderSenha = true;
  esconderConfirmar = true;

  formulario = this.fb.group(
    {
      nome: ['', [Validators.required, Validators.minLength(3)]],

      email: ['', [Validators.required, Validators.email]],

      senha: ['', [Validators.required, Validators.minLength(6)]],

      confirmarSenha: ['', Validators.required],

      aceitouPrivacidade: [false, Validators.requiredTrue],

      aceitouPromocoes: [false],
    },
    {
      validators: this.validarSenhas,
    },
  );

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  // Valida se as senhas são iguais
  validarSenhas(control: AbstractControl) {
    const senha = control.get('senha')?.value;
    const confirmar = control.get('confirmarSenha')?.value;

    if (!confirmar) {
      return null;
    }

    return senha === confirmar ? null : { senhasDiferentes: true };
  }

  // Salva o cadastro do usuário
  cadastrar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();

      this.snackBar.open('Preencha os campos corretamente!', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    const dados = this.formulario.getRawValue();

    // Recupera os usuários já cadastrados
    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]',
    );

    // Verifica se o e-mail já está cadastrado
    const existeEmail = usuarios.some(
      (usuario) =>
        usuario.email.toLowerCase() === dados.email!.trim().toLowerCase(),
    );

    if (existeEmail) {
      this.snackBar.open('Este e-mail já está cadastrado!', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Cria o novo usuário com informações digitadas
    const novoUsuario: Usuario = {
      nome: dados.nome!.trim(),
      email: dados.email!.trim().toLowerCase(),
      senha: dados.senha!,
      aceitouPrivacidade: dados.aceitouPrivacidade!,
      aceitouPromocoes: dados.aceitouPromocoes!,
    };

    // Adiciona o novo usuário à lista
    usuarios.push(novoUsuario);

    // Salva todos os usuários no LocalStorage
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    this.snackBar.open(
      'Cadastro realizado com sucesso!',
      'Fechar',
      {
        duration: 3000,
      },
    );

    // Limpa os campos
    this.formulario.reset({
      nome: '',
      email: '',
      senha: '',
      confirmarSenha: '',
      aceitouPrivacidade: false,
      aceitouPromocoes: false,
    });

    // Redireciona para tela de login após 2 segundos
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
  }
}
