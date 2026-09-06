import { Component } from '@angular/core';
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
  unidades: Unidade[] = [
    { value: 'recife', viewValue: 'Recife – Centro' },
    { value: 'boa-vista', viewValue: 'Recife – Boa Vista' },
    { value: 'coelhos', viewValue: 'Recife – Coelhos' },
  ];
}
