import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmar-exclusao',
  templateUrl: './confirmar-exclusao.component.html',
  styleUrls: ['./confirmar-exclusao.component.css']
})
export class ConfirmarExclusaoComponent {

   constructor(
    private dialogRef: MatDialogRef<ConfirmarExclusaoComponent>
  ) {}

  confirmar(): void {
    this.dialogRef.close(true);
  }

  naoConfirmar(): void {
    this.dialogRef.close(false);
  }

}
