import { Component, OnInit  } from '@angular/core';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-acompanhar-pedido',
  templateUrl: './acompanhar-pedido.component.html',
  styleUrls: ['./acompanhar-pedido.component.css'],
})
export class AcompanharPedidoComponent implements OnInit {
  numeroPedido: number = Math.floor(Math.random() * 999) + 1;
  unidadeSelecionada: string = '';

  constructor(public carrinhoService: CarrinhoService) {}

   ngOnInit() {
    this.unidadeSelecionada = this.carrinhoService.unidadeSelecionada;

    console.log('Produtos no carrinho:', this.carrinhoService.carrinho);
  }
}
