import { Component, OnInit } from '@angular/core';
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

  constructor(public carrinhoService: CarrinhoService) {}

  ngOnInit(): void {
    this.carrinhoService.carregarPedido();

    // Recupera o número original do pedido
    const numeroSalvo = localStorage.getItem('numeroPedido');

    if (numeroSalvo) {
      this.numeroPedido = Number(numeroSalvo);
    }

    console.log('Produtos do pedido:', this.carrinhoService.pedidoFinalizado);

    const unidadeSalva = localStorage.getItem('unidadeSelecionada') || '';

    const unidade = this.unidades[unidadeSalva];

    if (unidade) {
      this.unidadeSelecionada = unidade.nome;
      this.enderecoUnidade = unidade.endereco;
    }

    // Recupera a data original do pedido salva no LocalStorage
    const dataSalva = localStorage.getItem('dataPedido');

    if (dataSalva) {
      this.dataPedido = new Date(dataSalva);
    }

    // Recupera o tipo de recebimento
    this.tipoEntrega = (
      localStorage.getItem('tipoEntrega') || ''
    ).toLowerCase();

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
  horarioEtapa(minutos: number): Date | null {
    if (!this.dataPedido) {
      return null;
    }

    const horario = new Date(this.dataPedido);

    horario.setMinutes(horario.getMinutes() + minutos);

    return horario;
  }

  //Pensar futuramente :armazenar vários pedidos diferentes, precisa salvar o número junto com cada pedido p
}
// arrumar menu mobile ao clicar meus pedidos não funciona
// incluir funcionalidade ver meus pontos
