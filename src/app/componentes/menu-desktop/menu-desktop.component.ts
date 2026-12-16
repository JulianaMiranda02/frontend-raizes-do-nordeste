import { CarrinhoService } from './../../services/carrinho.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-menu-desktop',
  templateUrl: './menu-desktop.component.html',
  styleUrls: ['./menu-desktop.component.css'],
})

// Classe responsável pelo comportamento do menu desktop.
export class MenuDesktopComponent {
  nomeUsuario: string = '';

  constructor(
    private carrinhoService: CarrinhoService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {
    const usuario = JSON.parse(localStorage.getItem('usuarioLogado') || 'null');

    this.nomeUsuario = usuario ? usuario.nome.split(' ')[0] : '';
  }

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
      this.router.url === '/acompanhar-pedido' ||
      this.router.url === '/meus-pedidos' ||
      this.router.url === '/fidelidade'
    );
  }

  //verifica se o cliente selecionou uma unidade, antes de ir para  o carrinho.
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

  sair(): void {
    localStorage.removeItem('usuarioLogado');
    this.nomeUsuario = '';
    this.router.navigate(['/cardapio']);
  }
}
