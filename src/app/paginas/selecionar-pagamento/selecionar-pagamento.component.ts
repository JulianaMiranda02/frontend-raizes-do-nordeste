import { Router } from '@angular/router';
import { CarrinhoService } from 'src/app/services/carrinho.service';
import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmarPedidoDialogComponent } from '../confirmar-pedido-dialog/confirmar-pedido-dialog.component';

@Component({
  selector: 'app-selecionar-pagamento',
  templateUrl: './selecionar-pagamento.component.html',
  styleUrls: ['./selecionar-pagamento.component.css'],
})
export class SelecionarPagamentoComponent {
  codigoCupom: string = '';
  tipoPagar: string = '';

  constructor(
    public carrinhoService: CarrinhoService,
    private snackBar: MatSnackBar,
    private router: Router,
    private dialog: MatDialog,
  ) {}

  continuar() {
    if (this.tipoPagar === '') {
      this.snackBar.open('Selecione uma opção para continuar!', 'FECHAR', {
        duration: 3500,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });

      return;
    }

    // Salva a forma de pagamento escolhida
    localStorage.setItem('formaPagamento', this.tipoPagar);

    // Abre confirmação do pedido
    const dialogRef = this.dialog.open(ConfirmarPedidoDialogComponent, {
      width: '350px',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((resultado) => {
      if (resultado === true) {
        // arrumar a opção pagar pelo app depois
        if (this.tipoPagar === 'app') {
          this.router.navigate(['/pagar-app']);
        } else {
          // Salva os produtos como pedido
          this.carrinhoService.salvarPedido();
          // Após salvar o pedido, navega para a página de acompanhar o pedido
          this.router.navigate(['/acompanhar-pedido']);
        }

      }
    });
  }
}
