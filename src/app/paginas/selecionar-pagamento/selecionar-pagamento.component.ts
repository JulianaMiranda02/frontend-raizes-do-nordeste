import { CarrinhoService } from 'src/app/services/carrinho.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-selecionar-pagamento',
  templateUrl: './selecionar-pagamento.component.html',
  styleUrls: ['./selecionar-pagamento.component.css'],
})
export class SelecionarPagamentoComponent {
  codigoCupom: string = '';

  constructor(public carrinhoService: CarrinhoService) {}
}
