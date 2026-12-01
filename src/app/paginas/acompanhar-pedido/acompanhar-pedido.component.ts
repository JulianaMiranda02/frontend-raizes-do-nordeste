import { Component, OnInit } from '@angular/core';
import { CarrinhoService } from 'src/app/services/carrinho.service';

@Component({
  selector: 'app-acompanhar-pedido',
  templateUrl: './acompanhar-pedido.component.html',
  styleUrls: ['./acompanhar-pedido.component.css'],
})
export class AcompanharPedidoComponent implements OnInit {
  // Gera um número aleatório para identificar o pedido, entre 1 e 999
  numeroPedido: number = Math.floor(Math.random() * 999) + 1;

  unidadeSelecionada: string = ''; // Armazena o nome da unidade selecionada pelo usuário

  enderecoUnidade: string = '';

  dadosEntrega: any = {}; // Armazenar os dados recuperados do LocalStorage.

  dataPedido: Date = new Date(); // Armazena a data e o horário em que o pedido foi realizado.

  tipoEntrega: string = ''; // Tipo de recebimento

  frete: number = 0; // Valor do frete

  totalPedido: number = 0; // Total da compra

   // Dados das unidades
  unidades: any = {
    'recife': {
      nome: 'Recife – Centro',
      endereco: 'Rua do Imperador, 350 – Santo Antônio, Recife/PE – CEP 50010-240' 
    },
    'boa-vista': {
      nome: 'Recife – Boa Vista',
      endereco: 'Rua da Aurora, 820 – Boa Vista, Recife/PE – CEP 50050-000'
    },
    'coelhos': {
      nome: 'Recife – Coelhos',
      endereco: 'Rua dos Coelhos, 150 – Coelhos, Recife/PE – CEP 50070-550'
    }
  };

  constructor(public carrinhoService: CarrinhoService) {}

  ngOnInit(): void {
  
    this.carrinhoService.carregarPedido();

    console.log('Produtos do pedido:', this.carrinhoService.pedidoFinalizado);

    const unidadeSalva = localStorage.getItem('unidadeSelecionada') || '';

    const unidade = this.unidades[unidadeSalva];

    if (unidade) {
      this.unidadeSelecionada = unidade.nome;
      this.enderecoUnidade = unidade.endereco;
    }

    // Recupera o tipo de recebimento
    this.tipoEntrega = (localStorage.getItem('tipoEntrega') || '').toLowerCase();

    // Recupera o frete
    this.frete = Number(localStorage.getItem('fretePedido') || 0);

    // Recupera o total da compra
    const totalSalvo = localStorage.getItem('totalPedido');

    if (totalSalvo !== null) {
      this.totalPedido = Number(totalSalvo);
    } else {
      // Calcula o total caso ainda não exista valor salvo
      const subtotal = this.carrinhoService.pedidoFinalizado.reduce(
        (total, produto) => total + produto.preco * produto.quantidade,
        0,
      );

      this.totalPedido = subtotal + this.frete;
    }

    // Recupera os dados de entrega
    const dadosSalvos: string | null = localStorage.getItem('dadosEntrega');

    if (dadosSalvos) {
      this.dadosEntrega = JSON.parse(dadosSalvos);
    }
  }

  // Método responsável por calcular o horário de uma etapa do pedido
  horarioEtapa(minutos: number): Date {
    // Cria uma cópia da data e do horário inicial do pedido
    const horario = new Date(this.dataPedido);

    // Adiciona a quantidade de minutos recebida ao horário do pedido
    horario.setMinutes(horario.getMinutes() + minutos);

    return horario;
  }
}
