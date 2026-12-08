import { Injectable } from '@angular/core';
import { Produto } from '../models/produto';

// Estrutura de cada pedido
export interface Pedido {
  numero: number;
  data: string;
  produtos: Produto[];
  subtotal: number;
  frete: number;
  total: number;
  tipoEntrega: string;
  unidadeSelecionada: string;
  dadosEntrega: any;
}

@Injectable({
  providedIn: 'root',
})
export class CarrinhoService {
  constructor() {}

  // Lista de produtos do carrinho
  carrinho: Produto[] = [];

  // Dados de entrega
  tipoEntrega: string = '';
  unidadeSelecionada: string = '';
  frete: number = 0;

  // Produtos do pedido finalizado
  pedidoFinalizado: Produto[] = [];

  // Pedido que será acompanhado
  pedidoSelecionado: Pedido | null = null;

  // Define o tipo de recebimento e atualiza o frete
  definirEntrega(tipo: string): void {
    this.tipoEntrega = tipo;
    this.frete = tipo === 'entrega' ? 10 : 0;
  }

  // Atualiza o valor do frete
  atualizarFrete(valor: number): void {
    this.frete = valor;
  }

  // Calcula o subtotal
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

  // Calcula o total da compra
  get total(): number {
    return this.subtotal + this.frete;
  }

  // Limpa o carrinho
  limparCarrinho(): void {
    this.carrinho = [];
    this.frete = 0;
    this.tipoEntrega = '';
  }

  // Agrupa produtos repetidos
  agruparProdutos(produtos: Produto[]): Produto[] {
    const produtosAgrupados: Produto[] = [];

    produtos.forEach((produto) => {
      const existente = produtosAgrupados.find(
        (item) => item.id === produto.id,
      );

      if (existente) {
        existente.quantidade += produto.quantidade;
      } else {
        produtosAgrupados.push({
          ...produto,
        });
      }
    });

    return produtosAgrupados;
  }

  // Finaliza e salva um pedido
  salvarPedido(): Pedido | null {
    if (this.carrinho.length === 0) {
      console.log('Carrinho vazio. Não foi possível finalizar.');
      return null;
    }

    // Copia os produtos sem duplicação
    const produtos = this.agruparProdutos(this.carrinho);

    const subtotal = produtos.reduce(
      (total, produto) => total + produto.preco * produto.quantidade,
      0,
    );

    this.frete = this.tipoEntrega === 'entrega' ? 10 : 0;

    const totalPedido = subtotal + this.frete;

    const numeroPedido = Math.floor(100 + Math.random() * 900);

    const dataPedido = new Date().toISOString();

    // Cria o pedido completo
    const novoPedido: Pedido = {
      numero: numeroPedido,
      data: dataPedido,
      produtos: produtos,
      subtotal: subtotal,
      frete: this.frete,
      total: totalPedido,
      tipoEntrega: this.tipoEntrega,
      unidadeSelecionada: this.unidadeSelecionada,
      dadosEntrega: JSON.parse(localStorage.getItem('dadosEntrega') || '{}'),
    };

    // Recupera o histórico de pedidos
    const historico: Pedido[] = JSON.parse(
      localStorage.getItem('meusPedidos') || '[]',
    );

    // Adiciona sem apagar os pedidos anteriores
    historico.unshift(novoPedido);

    localStorage.setItem('meusPedidos', JSON.stringify(historico));

    // Concede 100 pontos pelo novo pedido
    this.adicionarPontos(numeroPedido, dataPedido);

    // Seleciona o pedido recém-finalizado
    this.selecionarPedido(numeroPedido);

    // Mantém compatibilidade com o código antigo
    this.pedidoFinalizado = produtos;

    localStorage.setItem('pedidoFinalizado', JSON.stringify(produtos));

    localStorage.setItem('dataPedido', dataPedido);
    localStorage.setItem('numeroPedido', numeroPedido.toString());
    localStorage.setItem('tipoEntrega', this.tipoEntrega);
    localStorage.setItem('fretePedido', this.frete.toString());
    localStorage.setItem('totalPedido', totalPedido.toString());
    localStorage.setItem('unidadeSelecionada', this.unidadeSelecionada);

    // Limpa o carrinho depois de salvar o pedido
    this.limparCarrinho();
    return novoPedido;
  }

  // Recupera todos os pedidos
  listarPedidos(): Pedido[] {
    return JSON.parse(localStorage.getItem('meusPedidos') || '[]');
  }

  // Seleciona um pedido específico pelo número
  selecionarPedido(numero: number): Pedido | null {
    const historico = this.listarPedidos();

    const pedido = historico.find((p) => p.numero === numero);

    if (!pedido) {
      return null;
    }

    this.pedidoSelecionado = pedido;

    localStorage.setItem('pedidoSelecionado', JSON.stringify(pedido));

    return pedido;
  }

  // Recupera o pedido selecionado
  carregarPedidoSelecionado(): Pedido | null {
    const pedidoSalvo = localStorage.getItem('pedidoSelecionado');

    if (!pedidoSalvo) {
      return null;
    }

    this.pedidoSelecionado = JSON.parse(pedidoSalvo);

    this.pedidoFinalizado = this.pedidoSelecionado?.produtos || [];

    return this.pedidoSelecionado;
  }

  // Carrega os produtos para compatibilidade com a tela antiga
  carregarPedido(): void {
    const pedido = this.carregarPedidoSelecionado();

    if (pedido) {
      this.pedidoFinalizado = pedido.produtos;
      return;
    }

    const pedidoSalvo = localStorage.getItem('pedidoFinalizado');

    if (pedidoSalvo) {
      this.pedidoFinalizado = JSON.parse(pedidoSalvo);
    }
  }

  // Adiciona 100 pontos por novo pedido
  private adicionarPontos(numero: number, data: string): void {
    // Identifica exclusivamente este pedido
    const identificador = `${numero}-${data}`;

    // Recupera os pedidos que já receberam pontos
    const pedidosPontuados: string[] = JSON.parse(
      localStorage.getItem('pedidosPontuados') || '[]',
    );

    // Impede pontuação duplicada
    if (pedidosPontuados.includes(identificador)) {
      return;
    }

    // Recupera o saldo atual
    const pontosAtuais = Number(localStorage.getItem('pontosFidelidade')) || 0;

    // Adiciona 100 pontos
    const novoSaldo = pontosAtuais + 100;

    localStorage.setItem('pontosFidelidade', novoSaldo.toString());

    // Registra o pedido pontuado
    pedidosPontuados.push(identificador);

    localStorage.setItem('pedidosPontuados', JSON.stringify(pedidosPontuados));
  }
}
