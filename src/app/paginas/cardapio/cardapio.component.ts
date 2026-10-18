import { Component, OnInit } from '@angular/core';
import { ProdutosService } from '../../services/produtos.service';

@Component({
  selector: 'app-cardapio',
  templateUrl: './cardapio.component.html',
  styleUrls: ['./cardapio.component.css'],
})
export class CardapioComponent implements OnInit {
  produtos: any[] = [];
  produtos_filtro: any[] = [];

  carregando = true;
  erro = '';
  categoriaSelecionada = '';

  constructor(private produtosService: ProdutosService) {}

  ngOnInit(): void {
    this.produtosService.listarProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.produtos_filtro = dados;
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
    if (this.categoriaSelecionada === categoria) {
      this.categoriaSelecionada = '';
      this.produtos_filtro = this.produtos;
      return;
    } else {
      this.categoriaSelecionada = categoria;
    }

    this.produtos_filtro = this.produtos.filter(function(produto){
      return produto.categoria === categoria;
    })
  }


}
