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

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'cadastro', component: CadastroComponent },
  { path: 'cardapio', component: CardapioComponent },
  { path: 'carrinho', component: CarrinhoComponent },
  { path: 'selecao-entrega', component: SelecaoEntregaComponent },
  { path: 'dados-entrega', component: DadosEntregaComponent },
  { path: 'selecionar-pagamento', component: SelecionarPagamentoComponent },
  { path: 'acompanhar-pedido', component: AcompanharPedidoComponent },
  { path: 'fidelidade', component: FidelidadeComponent },
  { path: 'meus-pedidos', component: MeusPedidosComponent },
  { path: 'minha-conta', component: MinhaContaComponent },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
