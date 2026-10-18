import { Component, OnInit } from '@angular/core';
import { ProdutosService } from '../../services/produtos.service';

@Component({
  selector: 'app-cardapio',
  templateUrl: './cardapio.component.html',
  styleUrls: ['./cardapio.component.css'],
})
export class CardapioComponent implements OnInit {
  produtos: any[] = [];
  carregando = true;
  erro = '';
  
  categoriaSelecionada = "";

  constructor(private produtosService: ProdutosService) {}

  ngOnInit(): void {
    this.produtosService.listarProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao buscar produtos', erro);
        this.erro = 'Não foi possível carregar os produtos.';
        this.carregando = false;
      },
    });
  }

  clicouBotaoCategoria(categoria: string) {
    this.categoriaSelecionada = categoria
  }  
}
