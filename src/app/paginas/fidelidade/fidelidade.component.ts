import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-fidelidade',
  templateUrl: './fidelidade.component.html',
  styleUrls: ['./fidelidade.component.css']
})
export class FidelidadeComponent {

  constructor(private snackBar: MatSnackBar) {}

  copiarCupom(codigo: string) {
  navigator.clipboard.writeText(codigo).then(() => {
    this.snackBar.open('Código copiado!', 'Fechar', {
      duration: 2000
    });
  });
}

}
