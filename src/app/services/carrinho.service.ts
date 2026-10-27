
import { Injectable } from '@angular/core';
import { Produto } from '../models/produto';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  constructor() { }


  carrinho: Produto[] = [];

  
}