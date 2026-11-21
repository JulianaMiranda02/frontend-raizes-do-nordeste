import { CarrinhoService } from './../../services/carrinho.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-desktop',
  templateUrl: './menu-desktop.component.html',
  styleUrls: ['./menu-desktop.component.css'],
})

// Classe responsável pelo comportamento do menu desktop.
export class MenuDesktopComponent {
  constructor(
    private carrinhoService: CarrinhoService,
    private router: Router,
  ) {}

  // Verifica se a rota atual é a página do carrinho
  get estaNoCarrinho(): boolean {
    return this.router.url === '/carrinho';
  }

  // Retorna a quantidade de produtos armazenados no carrinho.
  mostrarQuantidadeItens(): number {
    return this.carrinhoService.carrinho.length; // O length retorna o número de elementos existentes no array carrinho.
  }

  // Verifica se o usuário está nas rotas de dados de entrega ou seleção de entrega ou selecionar pagamento.
  // Se estiver em uma dessas rotas, retorna true e esconde o ícone do carrinho.
  // Caso contrário, retorna false e mantém o ícone visível.
  get esconderCarrinho(): boolean {
    return (
      this.router.url === '/dados-entrega' ||
      this.router.url === '/selecao-entrega' ||
      this.router.url === '/selecionar-pagamento' ||
      this.router.url === '/acompanhar-pedido'
    );
  }
}
