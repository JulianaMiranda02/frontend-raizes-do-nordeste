import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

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

  constructor(private http: HttpClient,private router: Router ) {}

  consultarCep() {
    // Remove caracteres que não são números
    const cepLimpo = this.cep.replace(/\D/g, '');

    // Verifica se possui 8 números
    if (cepLimpo.length !== 8) {
      return;
    }

    // Consulta a API ViaCEP
    this.http.get<any>(`https://viacep.com.br/ws/${cepLimpo}/json/`).subscribe({
      next: (dados) => {
        if (dados.erro) {
          alert('CEP não encontrado!');
          return;
        }

        // Preenche os campos automaticamente
        this.logradouro = dados.logradouro;
        this.bairro = dados.bairro;
        this.cidade = dados.localidade;
        this.estado = dados.uf;
      },

      error: () => {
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
  continuar() {
  this.router.navigate(['/selecionar-pagamento']);
}
}
