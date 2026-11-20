import { CarrinhoService } from 'src/app/services/carrinho.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-selecao-entrega',
  templateUrl: './selecao-entrega.component.html',
  styleUrls: ['./selecao-entrega.component.css']
})
export class SelecaoEntregaComponent {

  tipoEntrega: string = '';

  constructor(private router: Router, private carrinhoService: CarrinhoService,  private snackBar: MatSnackBar,) {}

  continuar() {

    if (this.tipoEntrega === '') {
    this.snackBar.open(
        'Selecione uma opção para continuar!',
        'FECHAR',
        {
          duration: 3500,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
        },
      );

      return;
  }

  this.carrinhoService.definirEntrega(this.tipoEntrega);


  if (this.tipoEntrega === 'entrega') {

      this.router.navigate(['/dados-entrega']);

    } else {

      this.router.navigate(['/selecionar-pagamento']);

    }
  }

}
