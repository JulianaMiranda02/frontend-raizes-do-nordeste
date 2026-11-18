import { Component, OnInit } from '@angular/core';
import { Produto } from 'src/app/models/produto';
import { CarrinhoService } from 'src/app/services/carrinho.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css'],
})
export class CarrinhoComponent implements OnInit {
  produtosCarrinho: Produto[] = [];

  constructor(
    private carrinhoService: CarrinhoService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Busca os produtos adicionados ao carrinho
    this.atualizarCarrinho();
  }

  // Atualiza a lista de produtos sem repetir os mesmos IDs
  atualizarCarrinho(): void {
    this.produtosCarrinho = this.carrinhoService.carrinho.filter(
      (produto, indice, lista) =>
        lista.findIndex((item) => item.id === produto.id) === indice,
    );
  }

  // Conta quantas vezes o produto foi adicionado ao carrinho
  mostrarQuantidadeProduto(id: number): number {
    return this.carrinhoService.carrinho.filter((produto) => produto.id === id)
      .length;
  }

  // Adiciona mais uma unidade do produto ao carrinho
  clicouBotaoAdicionar(
    id: number,
    categoria: string,
    link_imagem: string,
    nome: string,
    preco: number,
  ): void {
    this.carrinhoService.carrinho.push({
      id: id,
      nome: nome,
      preco: preco,
      categoria: categoria,
      link_imagem: link_imagem,
      quantidade: 1
    });

    // Atualiza a lista exibida
    this.atualizarCarrinho();
  }
  // Remove uma unidade do produto do carrinho
  clicouBotaoRemover(id: number): void {
    const indice = this.carrinhoService.carrinho.findIndex(
      (produto) => produto.id === id,
    );

    if (indice !== -1) {
      this.carrinhoService.carrinho.splice(indice, 1);
    }

    // Atualiza a lista exibida
    this.atualizarCarrinho();
  }

  // Soma a quantidade total de produtos no carrinho
  calcularQuantidadeTotal(): number {
    return this.carrinhoService.carrinho.length;
  }

  // Calcula o valor total dos produtos no carrinho
  calcularTotal(): number {
    return this.carrinhoService.carrinho.reduce(
      (total, produto) => total + produto.preco,
      0,
    );
  }

  // Função para limpar todos os produtos
  limparCarrinho(): void {
    this.carrinhoService.limparCarrinho();
    this.atualizarCarrinho();
  }

  // Continua o pedido
  continuarPedido(): void {
    if (this.carrinhoService.carrinho.length === 0) {
      this.snackBar.open(
        'Adicione pelo menos um produto ao carrinho!',
        'FECHAR',
        {
          duration: 3500,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
        },
      );

      return;
    }

    this.router.navigate(['/selecao-entrega']);
  }
}
