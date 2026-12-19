import { Component, OnInit } from '@angular/core';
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
export class SeletorUnidadeComponent implements OnInit {
  unidadeSelecionada: string = '';

  constructor(private carrinhoService: CarrinhoService) {}

  unidades: Unidade[] = [
    { value: 'recife', viewValue: 'Recife – Centro' },
    { value: 'boa-vista', viewValue: 'Recife – Boa Vista' },
    { value: 'coelhos', viewValue: 'Recife – Coelhos' },
  ];

  ngOnInit(): void {
    this.unidadeSelecionada = '';
    this.carrinhoService.unidadeSelecionada = '';
    localStorage.removeItem('unidadeSelecionada');
  }

  selecionarUnidade(): void {
    this.carrinhoService.unidadeSelecionada = this.unidadeSelecionada;

    // salvar a unidade no localstorage
    localStorage.setItem('unidadeSelecionada', this.unidadeSelecionada);
  }
}
