import { CarrinhoService } from 'src/app/services/carrinho.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-selecao-entrega',
  templateUrl: './selecao-entrega.component.html',
  styleUrls: ['./selecao-entrega.component.css']
})
export class SelecaoEntregaComponent {

  tipoEntrega: string = '';

  constructor(private router: Router, private carrinhoService: CarrinhoService) {}

  continuar() {

    if (this.tipoEntrega === '') {
      alert('Escolha uma opção!');
      return;
  }

  this.carrinhoService.definirEntrega(this.tipoEntrega);


  if (this.tipoEntrega === 'entrega') {

      this.router.navigate(['/dados-entrega']);

    } else {

      this.router.navigate(['/selecionar-pagamento']);

    }
  }

}
