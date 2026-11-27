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

  dadosEntrega: any = {}; // Armazenar os dados recuperados do LocalStorage.

  dataPedido: Date = new Date(); // Armazena a data e o horário em que o pedido foi realizado.

  constructor(public carrinhoService: CarrinhoService) {}

  ngOnInit() {
    // Recupera do serviço a unidade selecionada pelo usuário
    this.unidadeSelecionada = this.carrinhoService.unidadeSelecionada;

    this.carrinhoService.carregarPedido();

    console.log('Produtos no carrinho:', this.carrinhoService.carrinho);

    // Recupera os dados de entrega do LocalStorage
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
