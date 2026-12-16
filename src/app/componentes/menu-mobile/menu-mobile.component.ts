import { CarrinhoService } from 'src/app/services/carrinho.service';
import { MenuService } from '../../services/menu.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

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
    private snackBar: MatSnackBar,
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

  // Verifica se o usuário está nas rotas
  // Se estiver em uma dessas rotas, retorna true e esconde o ícone do carrinho.
  // Caso contrário, retorna false e mantém o ícone visível.
  get esconderCarrinho(): boolean {
    return (
      this.router.url === '/dados-entrega' ||
      this.router.url === '/selecao-entrega' ||
      this.router.url === '/selecionar-pagamento' ||
      this.router.url === '/acompanhar-pedido' ||
      this.router.url === '/meus-pedidos' ||
      this.router.url === '/fidelidade' 
      
    );
  }

  // verifica se o cliente selecionou uma unidade antes ir para carrinho
  irParaCarrinho(): void {
    if (!this.carrinhoService.unidadeSelecionada) {
      this.snackBar.open(
        'É necessário escolher uma unidade antes de acessar o carrinho.',
        'Fechar',
        { duration: 3000 },
      );

      return;
    }

    this.router.navigate(['/carrinho']);
  }
}
