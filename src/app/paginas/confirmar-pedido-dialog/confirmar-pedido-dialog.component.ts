import { MatDialogRef } from '@angular/material/dialog';
import { Component } from '@angular/core';

@Component({
  selector: 'app-confirmar-pedido-dialog',
  templateUrl: './confirmar-pedido-dialog.component.html',
  styleUrls: ['./confirmar-pedido-dialog.component.css']
})
export class ConfirmarPedidoDialogComponent {

  constructor(
    private dialogRef: MatDialogRef<ConfirmarPedidoDialogComponent>
  ) {}

  confirmar() {
    this.dialogRef.close(true);
  }

  naoConfirmar() {
    this.dialogRef.close(false);
  }

}
