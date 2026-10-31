
import { Injectable } from '@angular/core';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  constructor() { }


  carrinho: Produto[] = [];

   // Limpa todos os produtos do carrinho
  limparCarrinho(): void {
    this.carrinho = [];
  }

  
}