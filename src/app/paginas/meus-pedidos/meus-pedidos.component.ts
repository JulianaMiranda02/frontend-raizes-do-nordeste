import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService, Pedido } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-meus-pedidos',
  templateUrl: './meus-pedidos.component.html',
  styleUrls: ['./meus-pedidos.component.css'],
})
export class MeusPedidosComponent implements OnInit {

  pedidos: Pedido[] = [];

  constructor(
    private carrinhoService: CarrinhoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarPedidos();
  }

  // Carrega o histórico de pedidos
  carregarPedidos(): void {
    this.pedidos = this.carrinhoService.listarPedidos();
  }

  // Calcula a quantidade total de produtos
  quantidadeProdutos(produtos: any[]): number {
    if (!produtos) {
      return 0;
    }

    return produtos.reduce(
      (total, produto) => total + produto.quantidade,
      0
    );
  }

  // Mostra o nome da unidade
  nomeUnidade(unidade: string): string {

    const unidades: any = {
      'recife': 'Recife - Centro',
      'boa-vista': 'Recife - Boa Vista',
      'coelhos': 'Recife - Coelhos'
    };

    return unidades[unidade] || unidade || 'Não informada';
  }

  // Abre o acompanhamento do pedido selecionado
  verPedido(numero: number): void {

    const pedido = this.carrinhoService.selecionarPedido(numero);

    if (!pedido) {
      alert('Não foi possível encontrar este pedido.');
      return;
    }

    this.router.navigate(['/acompanhar-pedido']);
  }

}
