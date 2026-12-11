import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-dados-entrega',
  templateUrl: './dados-entrega.component.html',
  styleUrls: ['./dados-entrega.component.css'],
})
export class DadosEntregaComponent {
  cep = '';
  logradouro = '';
  numero = '';
  bairro = '';
  cidade = '';
  estado = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  cepTentado = false;
  cepConsultadoValido = false;

  consultarCep() {
    // Remove caracteres que não são números
    const cepLimpo = this.cep.replace(/\D/g, '');

    // Verifica se possui 8 números
    if (cepLimpo.length !== 8) {
      this.cepConsultadoValido = false;
      return;
    }

    // Consulta a API ViaCEP
    this.http.get<any>(`https://viacep.com.br/ws/${cepLimpo}/json/`).subscribe({
      next: (dados) => {
        if (dados.erro) {
          this.cepConsultadoValido = false;
          alert('CEP não encontrado!');
          return;
        }
        this.cepConsultadoValido = true;

        // Preenche os campos automaticamente
        this.logradouro = dados.logradouro;
        this.bairro = dados.bairro;
        this.cidade = dados.localidade;
        this.estado = dados.uf;
      },

      error: () => {
        this.cepConsultadoValido = false;
        alert('Erro ao consultar o CEP!');
      },
    });
  }

  telefone: string = '';

  formatarTelefone() {
    // Remove tudo que não for número
    let numero = this.telefone.replace(/\D/g, '');

    // Limita a 11 números
    numero = numero.substring(0, 11);

    if (numero.length <= 10) {
      // Formato telefone fixo
      numero = numero.replace(/^(\d{2})(\d)/, '($1) $2');
      numero = numero.replace(/(\d{4})(\d)/, '$1-$2');
    } else {
      // Formato celular
      numero = numero.replace(/^(\d{2})(\d)/, '($1) $2');
      numero = numero.replace(/(\d{5})(\d)/, '$1-$2');
    }

    this.telefone = numero;
  }

  // Verifica se todos os campos foram preenchidos
  get formularioValido(): boolean {
    return (
      this.cep.replace(/\D/g, '').length === 8 &&
      this.cepConsultadoValido &&
      this.logradouro.trim().length > 0 &&
      this.numeroValido &&
      this.bairro.trim().length > 0 &&
      this.cidade.trim().length > 0 &&
      this.estado.trim().length > 0 &&
      this.telefone.replace(/\D/g, '').length >= 10
    );
  }

  // Salva os dados de entrega no navegador
  salvarDadosEntrega(): void {
    const dadosEntrega = {
      cep: this.cep,
      logradouro: this.logradouro,
      numero: this.numero,
      bairro: this.bairro,
      cidade: this.cidade,
      estado: this.estado,
      telefone: this.telefone,
    };

    localStorage.setItem('dadosEntrega', JSON.stringify(dadosEntrega));
  }

  continuar() {
    if (!this.formularioValido) {
      return;
    }

    // Salva os dados antes de mudar de página
    this.salvarDadosEntrega();

    // Vai para a tela de pagamento
    this.router.navigate(['/selecionar-pagamento']);
  }

  formatarCep(): void {
    // Remove tudo que não for número
    let valor = this.cep.replace(/\D/g, '');

    // Limita a 8 números
    valor = valor.substring(0, 8);

    // Adiciona o hífen depois dos 5 primeiros números
    if (valor.length > 5) {
      valor = valor.replace(/^(\d{5})(\d{1,3})$/, '$1-$2');
    }

    this.cep = valor;

    // Exige uma nova consulta quando o CEP for alterado
    this.cepConsultadoValido = false;
  }
  // Validação do numero da casa
  numeroTentado = false;
  get numeroValido(): boolean {
    return /^\d+$/.test(this.numero.trim());
  }
}
