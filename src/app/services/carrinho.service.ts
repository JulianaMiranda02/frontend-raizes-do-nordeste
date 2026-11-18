import { Injectable } from '@angular/core';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root',
})
export class CarrinhoService {
  constructor() {}

  // Lista de produtos do carrinho
  carrinho: Produto[] = [];

  // Valor do frete
  frete: number = 0;

  // Atualiza o valor do frete
  atualizarFrete(valor: number): void {
    this.frete = valor;
  }

  // Calcula o subtotal dos produtos
  get subtotal(): number {
    return this.carrinho.reduce(
      (total, produto) => total + produto.preco * produto.quantidade,
      0,
    );
  }

  // Calcula a quantidade total de itens
  get quantidadeItens(): number {
    return this.carrinho.reduce(
      (total, produto) => total + produto.quantidade,
      0,
    );
  }

  // Calcula o total da compra com frete
  get total(): number {
    return this.subtotal + this.frete;
  }

  // Limpa todos os produtos do carrinho
  limparCarrinho(): void {
    this.carrinho = [];
    this.frete = 0;
  }
}
