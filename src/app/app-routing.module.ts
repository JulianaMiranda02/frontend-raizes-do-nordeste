import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './paginas/login/login.component';
import { CadastroComponent } from './paginas/cadastro/cadastro.component';
import { CardapioComponent } from './paginas/cardapio/cardapio.component';
import { CarrinhoComponent } from './paginas/carrinho/carrinho.component';
import { SelecaoEntregaComponent } from './paginas/selecao-entrega/selecao-entrega.component';
import { DadosEntregaComponent } from './paginas/dados-entrega/dados-entrega.component';
import { SelecionarPagamentoComponent } from './paginas/selecionar-pagamento/selecionar-pagamento.component';
import { AcompanharPedidoComponent } from './paginas/acompanhar-pedido/acompanhar-pedido.component';
import { FidelidadeComponent } from './paginas/fidelidade/fidelidade.component';
import { MeusPedidosComponent } from './paginas/meus-pedidos/meus-pedidos.component';
import { MinhaContaComponent } from './paginas/minha-conta/minha-conta.component';
import { AutenticacaoGuard } from './guards/autenticacao.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'cardapio', component: CardapioComponent },
  { path: 'carrinho', component: CarrinhoComponent, canActivate: [AutenticacaoGuard]},
  { path: 'selecao-entrega', component: SelecaoEntregaComponent, canActivate: [AutenticacaoGuard] },
  { path: 'dados-entrega', component: DadosEntregaComponent, canActivate: [AutenticacaoGuard] },
  { path: 'selecionar-pagamento', component: SelecionarPagamentoComponent, canActivate: [AutenticacaoGuard] },
  { path: 'acompanhar-pedido', component: AcompanharPedidoComponent, canActivate: [AutenticacaoGuard] },
  { path: 'fidelidade', component: FidelidadeComponent, canActivate: [AutenticacaoGuard] },
  { path: 'meus-pedidos', component: MeusPedidosComponent, canActivate: [AutenticacaoGuard] },
  { path: 'minha-conta', component: MinhaContaComponent, canActivate: [AutenticacaoGuard] },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
