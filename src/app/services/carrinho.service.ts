import { Injectable } from '@angular/core';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root',
})
export class CarrinhoService {
  constructor() {}

  // Lista de produtos do carrinho
  carrinho: Produto[] = [];

  // Tipo de recebimento escolhido
  tipoEntrega: string = '';

  unidadeSelecionada: string = '';

  // Valor do frete
  frete: number = 0;

  // Define o tipo de recebimento e atualiza o frete
  definirEntrega(tipo: string): void {
    this.tipoEntrega = tipo;

    if (tipo === 'entrega') {
      this.frete = 10;
    } else {
      this.frete = 0;
    }
  }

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
    this.tipoEntrega = '';
  }

  // Lista que armazena os produtos do pedido finalizado
  pedidoFinalizado: Produto[] = [];

  // Método responsável por salvar os produtos do carrinho
  salvarPedido(): void {
    // Copia todos os produtos do carrinho para a lista de pedido finalizado
    this.pedidoFinalizado = [...this.carrinho];

    // Define o frete conforme o tipo de recebimento
    this.frete = this.tipoEntrega === 'entrega' ? 10 : 0;

    // Calcula o total da compra
    const totalPedido = this.subtotal + this.frete;

    // Salva os produtos
    localStorage.setItem(
      'pedidoFinalizado',
      JSON.stringify(this.pedidoFinalizado),
    );

    // Salva a data e hora em que o pedido foi realizado
    localStorage.setItem('dataPedido', new Date().toISOString());

    // Gera e salva o número do pedido
    const numeroPedido = Math.floor(Math.random() * 999) + 1;

    localStorage.setItem('numeroPedido', numeroPedido.toString());

    // Salva o tipo de entrega
    localStorage.setItem('tipoEntrega', this.tipoEntrega);

    // Salva o valor do frete
    localStorage.setItem('fretePedido', this.frete.toString());

    // Salva o total da compra
    localStorage.setItem('totalPedido', totalPedido.toString());
  }

  carregarPedido(): void {
    // Recupera os produtos salvos
    const pedidoSalvo = localStorage.getItem('pedidoFinalizado');

    if (pedidoSalvo) {
      const produtos: Produto[] = JSON.parse(pedidoSalvo);

      // Cria uma lista para armazenar produtos agrupados
      const produtosAgrupados: Produto[] = [];

      produtos.forEach((produto) => {
        // Procura se o produto já existe na lista
        const produtoExistente = produtosAgrupados.find(
          (p) => p.id === produto.id,
        );

        if (produtoExistente) {
          // Soma as quantidades
          produtoExistente.quantidade += produto.quantidade;
        } else {
          // Adiciona uma cópia do produto
          produtosAgrupados.push({ ...produto });
        }
      });

      // Atualiza a lista do pedido
      this.pedidoFinalizado = produtosAgrupados;
    }
  }
}
