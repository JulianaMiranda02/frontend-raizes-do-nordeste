import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-fidelidade',
  templateUrl: './fidelidade.component.html',
  styleUrls: ['./fidelidade.component.css']
})
export class FidelidadeComponent implements OnInit {

   pontos: number = 0;

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.atualizarPontos();
  }

  // Recupera o saldo de pontos
  atualizarPontos(): void {
    this.pontos = Number(
      localStorage.getItem('pontosFidelidade')
    ) || 0;
  }

  copiarCupom(codigo: string) {
  navigator.clipboard.writeText(codigo).then(() => {
    this.snackBar.open('Código copiado!', 'Fechar', {
      duration: 2000
    });
  });
}

}

// Falta implementar o resgate e o desconto dos pontos.
// Não esquecer implementar no pagar pelo app (salvar pontos) por enquanto so fazemos  salvar pontos quando é pagar ao receber..
