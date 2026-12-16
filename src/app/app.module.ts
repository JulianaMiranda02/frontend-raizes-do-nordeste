import { MatSelectModule } from '@angular/material/select';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LoginComponent } from './paginas/login/login.component';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CadastroComponent } from './paginas/cadastro/cadastro.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MenuDesktopComponent } from './componentes/menu-desktop/menu-desktop.component';
import { CardapioComponent } from './paginas/cardapio/cardapio.component';
import { MatCardModule } from '@angular/material/card';
import { SeletorUnidadeComponent } from './componentes/seletor-unidade/seletor-unidade.component';
import { MenuMobileComponent } from './componentes/menu-mobile/menu-mobile.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { HttpClientModule } from '@angular/common/http';
import { MatBadgeModule } from '@angular/material/badge';
import { CarrinhoComponent } from './paginas/carrinho/carrinho.component';
import { MatDividerModule } from '@angular/material/divider';
import { SelecaoEntregaComponent } from './paginas/selecao-entrega/selecao-entrega.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatRadioModule } from '@angular/material/radio';
import { DadosEntregaComponent } from './paginas/dados-entrega/dados-entrega.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SelecionarPagamentoComponent } from './paginas/selecionar-pagamento/selecionar-pagamento.component';
import { AcompanharPedidoComponent } from './paginas/acompanhar-pedido/acompanhar-pedido.component';
import { FidelidadeComponent } from './paginas/fidelidade/fidelidade.component';
import { MeusPedidosComponent } from './paginas/meus-pedidos/meus-pedidos.component';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { ConfirmarPedidoDialogComponent } from './paginas/confirmar-pedido-dialog/confirmar-pedido-dialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MinhaContaComponent } from './paginas/minha-conta/minha-conta.component';
import { ConfirmarExclusaoComponent } from './paginas/confirmar-exclusao/confirmar-exclusao.component';
import { MatMenuModule } from '@angular/material/menu';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    CadastroComponent,
    MenuDesktopComponent,
    CardapioComponent,
    SeletorUnidadeComponent,
    MenuMobileComponent,
    CarrinhoComponent,
    SelecaoEntregaComponent,
    DadosEntregaComponent,
    SelecionarPagamentoComponent,
    AcompanharPedidoComponent,
    FidelidadeComponent,
    MeusPedidosComponent,
    ConfirmarPedidoDialogComponent,
    MinhaContaComponent,
    ConfirmarExclusaoComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,

    // Componentes do Material
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatCardModule,
    MatSelectModule,
    MatSidenavModule,
    MatBadgeModule,
    MatDividerModule,
    MatSnackBarModule,
    MatRadioModule,
    MatButtonToggleModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatMenuModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
