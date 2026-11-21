import { Component } from '@angular/core';
import { CarrinhoService } from 'src/app/services/carrinho.service';
interface Unidade {
  value: string;
  viewValue: string;
}
@Component({
  selector: 'app-seletor-unidade',
  templateUrl: './seletor-unidade.component.html',
  styleUrls: ['./seletor-unidade.component.css'],
})
export class SeletorUnidadeComponent {
  unidadeSelecionada: string = '';

  constructor(private carrinhoService: CarrinhoService) {}

  unidades: Unidade[] = [
    { value: 'recife', viewValue: 'Recife – Centro' },
    { value: 'boa-vista', viewValue: 'Recife – Boa Vista' },
    { value: 'coelhos', viewValue: 'Recife – Coelhos' },
  ];

  selecionarUnidade() {
    this.carrinhoService.unidadeSelecionada = this.unidadeSelecionada;
  }
}
