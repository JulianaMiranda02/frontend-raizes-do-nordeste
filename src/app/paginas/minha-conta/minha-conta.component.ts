import { Component } from '@angular/core';

@Component({
  selector: 'app-minha-conta',
  templateUrl: './minha-conta.component.html',
  styleUrls: ['./minha-conta.component.css']
})
export class MinhaContaComponent {

  nome: string = '';
  email: string = '';
  senha: string = '';


   aceitaPromocoes: boolean = false;

   salvarAlteracoes() {
    console.log('Alterações salvas!');
  }

  sairDaConta() {
    // Sair da conta
  }

  excluirConta() {
    // Excluir conta
  }


}
