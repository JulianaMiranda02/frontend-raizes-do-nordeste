import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './paginas/login/login.component';
import { CadastroComponent } from './paginas/cadastro/cadastro.component';
import { CardapioComponent } from './paginas/cardapio/cardapio.component';
import { CarrinhoComponent } from './paginas/carrinho/carrinho.component';
import { SelecaoEntregaComponent } from './paginas/selecao-entrega/selecao-entrega.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'cardapio', component: CardapioComponent },
  { path: 'carrinho', component: CarrinhoComponent },
  { path: 'selecao-entrega', component: SelecaoEntregaComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
