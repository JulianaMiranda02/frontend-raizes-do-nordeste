import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-acompanhar-pedido',
  templateUrl: './acompanhar-pedido.component.html',
  styleUrls: ['./acompanhar-pedido.component.css'],
})
export class AcompanharPedidoComponent implements OnInit {
  numeroPedido: number = 0;

  unidadeSelecionada: string = ''; // Armazena o nome da unidade selecionada pelo usuário

  enderecoUnidade: string = '';

  dadosEntrega: any = {}; // Armazenar os dados recuperados do LocalStorage.

  dataPedido: Date | null = null;

  tipoEntrega: string = ''; // Tipo de recebimento

  frete: number = 0; // Valor do frete

  totalPedido: number = 0; // Total da compra

  formaPagamento: string = '';

  etapasPedido: string[] = [];

  desconto: number = 0;

  // Dados das unidades
  unidades: any = {
    recife: {
      nome: 'Recife – Centro',
      endereco:
        'Rua do Imperador, 350 – Santo Antônio, Recife/PE – CEP 50010-240',
    },
    'boa-vista': {
      nome: 'Recife – Boa Vista',
      endereco: 'Rua da Aurora, 820 – Boa Vista, Recife/PE – CEP 50050-000',
    },
    coelhos: {
      nome: 'Recife – Coelhos',
      endereco: 'Rua dos Coelhos, 150 – Coelhos, Recife/PE – CEP 50070-550',
    },
  };

  constructor(
    public carrinhoService: CarrinhoService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Recupera o pedido selecionado
    const pedido = this.carrinhoService.carregarPedidoSelecionado();

    if (!pedido) {
      console.log('Nenhum pedido selecionado.');
      return;
    }

    this.formaPagamento = localStorage.getItem('formaPagamento') || 'receber';

    // Recupera o número do pedido
    this.numeroPedido = pedido.numero;

    // Recupera os produtos do pedido
    this.carrinhoService.pedidoFinalizado = pedido.produtos;

    // Recupera a data
    this.dataPedido = new Date(pedido.data);

    // Recupera o tipo de recebimento
    this.tipoEntrega = pedido.tipoEntrega.toLowerCase();

    this.definirEtapas();

    // Recupera o frete
    this.frete = pedido.frete;

    // Recupera o desconto
    this.desconto = pedido.desconto || 0;

    // Recupera o total
    this.totalPedido = pedido.total;

    // Recupera os dados de entrega
    this.dadosEntrega = pedido.dadosEntrega || {};

    // Recupera a unidade selecionada
    const unidadeSalva = pedido.unidadeSelecionada || '';

    const unidade = this.unidades[unidadeSalva];

    if (unidade) {
      this.unidadeSelecionada = unidade.nome;
      this.enderecoUnidade = unidade.endereco;
    } else {
      this.unidadeSelecionada = unidadeSalva;
      this.enderecoUnidade = '';
    }

    console.log('Pedido selecionado:', pedido);

    console.log('Produtos do pedido:', this.carrinhoService.pedidoFinalizado);
  }

  // Método responsável por calcular o horário de uma etapa do pedido
  horarioEtapa(minutos: number): Date | null {
    if (!this.dataPedido) {
      return null;
    }

    const horario = new Date(this.dataPedido);

    horario.setMinutes(horario.getMinutes() + minutos);

    return horario;
  }

  definirEtapas(): void {
    if (this.tipoEntrega === 'entrega') {
      this.etapasPedido = [
        'Pedido confirmado',
        'Em preparação',
        'Pronto para entrega',
        'Saiu para entrega',
        'Entregue',
      ];
    } else {
      this.etapasPedido = [
        'Pedido confirmado',
        'Em preparação',
        'Pronto para retirada',
        'Retirado',
      ];
    }
  }

  verPontos() {
    this.router.navigate(['/fidelidade']);
  }
}
