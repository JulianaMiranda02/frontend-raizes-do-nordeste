import { Component, OnInit } from '@angular/core';
import { ProdutosService } from '../../services/produtos.service';
import { Produto } from 'src/app/models/produto';
import { CarrinhoService } from 'src/app/services/carrinho.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-cardapio',
  templateUrl: './cardapio.component.html',
  styleUrls: ['./cardapio.component.css'],
})
export class CardapioComponent implements OnInit {
  produtos: Produto[] = [];
  produtos_filtro: Produto[] = [];

  carregando = true;
  erro = '';
  categoriaSelecionada = '';

  constructor(
    private produtosService: ProdutosService,
    private carrinhoService: CarrinhoService,
    private snackBar: MatSnackBar,
  ) {}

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

    this.produtos_filtro = this.produtos.filter(function (produto) {
      return produto.categoria === categoria;
    });
  }

  clicouBotaoAdicionar(
    id: number,
    categoria: string,
    link_imagem: string,
    nome: string,
    preco: number,
  ) {
    this.carrinhoService.carrinho.push({
      id: id,
      nome: nome,
      preco: preco,
      categoria: categoria,
      link_imagem: link_imagem,
      quantidade: 1,
    });

// Mostra a mensagem de produto adicionado ao carrinho para o usuário 
    this.snackBar.open(
    'Produto adicionado ao carrinho !',
    'Fechar',
    {
      duration: 2000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
       panelClass: ['mensagem-sucesso']
    }
  );

    //  TESTE PARA VER APARECE NO CARRINHO
    console.log('Produtos no carrinho:', this.carrinhoService.carrinho);
  }

  clicouBotaoRemover(id: number) {
    const indice = this.carrinhoService.carrinho.findIndex(
      (produto) => produto.id === id,
    );

    if (indice !== -1) {
      this.carrinhoService.carrinho.splice(indice, 1);
    }
  }

  mostrarQuantidadeProduto(id: number) {
    const quantidade = this.carrinhoService.carrinho.filter(
      (produto) => produto.id === id,
    ).length;

    return quantidade;
  }
}
