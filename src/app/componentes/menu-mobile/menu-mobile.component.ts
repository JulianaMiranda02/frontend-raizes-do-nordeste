import { CarrinhoService } from 'src/app/services/carrinho.service';
import { MenuService } from '../../services/menu.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-mobile',
  templateUrl: './menu-mobile.component.html',
  styleUrls: ['./menu-mobile.component.css'],
})
export class MenuMobileComponent {
  constructor(
    private menuService: MenuService,
    private carrinhoService: CarrinhoService,
    private router: Router,
  ) {}

  clicouHamburguer() {
    this.menuService.HamburguerClick.next();
  }

  // Verifica se a rota atual é a página do carrinho
  get estaNoCarrinho(): boolean {
    return this.router.url === '/carrinho';
  }

  // Retorna a quantidade de produtos armazenados no carrinho.
  mostrarQuantidadeItens(): number {
    return this.carrinhoService.carrinho.length; // O length retorna o número de elementos existentes no array carrinho.
  }
}
