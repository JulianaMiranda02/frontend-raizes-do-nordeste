import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css'],
})
export class CadastroComponent {
  esconderSenha = true;
  esconderConfirmar = true;

   constructor(private fb: FormBuilder) {}

    formulario = this.fb.group({
    aceitouPrivacidade: [false, Validators.requiredTrue]
  });
  
}
