import { Router } from '@angular/router';
import { CarrinhoService } from 'src/app/services/carrinho.service';
import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmarPedidoDialogComponent } from '../confirmar-pedido-dialog/confirmar-pedido-dialog.component';

interface Cupom {
  codigo: string;
  percentual: number;
  categoria: string;
  resgatado: boolean;
  utilizado: boolean;
}

@Component({
  selector: 'app-selecionar-pagamento',
  templateUrl: './selecionar-pagamento.component.html',
  styleUrls: ['./selecionar-pagamento.component.css'],
})
export class SelecionarPagamentoComponent {
  codigoCupom: string = '';
  tipoPagar: string = '';
  mensagemCupom: string = '';
  cupomAplicado: boolean = false;

  constructor(
    public carrinhoService: CarrinhoService,
    private snackBar: MatSnackBar,
    private router: Router,
    private dialog: MatDialog,
  ) {}

  // Verifica se o produto pertence à categoria do cupom
  categoriaCompativel(
    categoriaProduto: string,
    categoriaCupom: string,
  ): boolean {
    const normalizar = (texto: string) =>
      texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

    return normalizar(categoriaProduto) === normalizar(categoriaCupom);
  }

  // Exibe mensagens de validação
  exibirMensagem(mensagem: string, sucesso: boolean): void {
    this.mensagemCupom = mensagem;
    this.cupomAplicado = sucesso;
  }

  // Aplica o cupom de desconto
  aplicarCupom(): void {
    if (!this.codigoCupom.trim()) {
      this.exibirMensagem('Digite o código do cupom.', false);
      return;
    }

    if (this.carrinhoService.codigoCupomAplicado) {
      this.exibirMensagem('Um cupom já foi aplicado nesta compra.', true);
      return;
    }

    const cupons: Cupom[] = JSON.parse(
      localStorage.getItem('cuponsFidelidade') || '[]',
    );

    const codigoDigitado = this.codigoCupom.trim().toUpperCase();

    const cupom = cupons.find((c) => c.codigo.toUpperCase() === codigoDigitado);

    if (!cupom) {
      this.exibirMensagem('Cupom inválido.', false);
      return;
    }

    if (!cupom.resgatado) {
      this.exibirMensagem(
        'Você precisa resgatar este cupom na tela Fidelidade.',
        false,
      );
      return;
    }

    if (cupom.utilizado) {
      this.exibirMensagem('Este cupom já foi utilizado.', false);
      return;
    }

    // Cupom de frete grátis
    if (cupom.categoria === 'frete') {
      if (this.carrinhoService.tipoEntrega !== 'entrega') {
        this.exibirMensagem(
          'Este cupom é válido somente para pedidos com entrega.',
          false,
        );
        return;
      }

      if (this.carrinhoService.frete <= 0) {
        this.exibirMensagem('Não há frete para aplicar o desconto.', false);
        return;
      }

      // aplicar desconto
      this.carrinhoService.aplicarDescontoCupom(
        cupom.codigo,
        cupom.categoria,
        this.carrinhoService.frete,
      );

      this.exibirMensagem('Cupom aplicado! Você ganhou frete grátis.', true);
      return;
    }

    // Verifica os produtos compatíveis com o cupom
    const produtosElegiveis = this.carrinhoService.carrinho.filter((produto) =>
      this.categoriaCompativel(produto.categoria, cupom.categoria),
    );

    if (produtosElegiveis.length === 0) {
      this.exibirMensagem(
        'Este cupom não é válido para os produtos do seu carrinho.',
        false,
      );
      return;
    }

    // Calcula o desconto somente sobre os produtos elegíveis
    const subtotalElegivel = produtosElegiveis.reduce(
      (total, produto) => total + produto.preco * produto.quantidade,
      0,
    );

    const desconto = subtotalElegivel * (cupom.percentual / 100);

    this.carrinhoService.aplicarDescontoCupom(
      cupom.codigo,
      cupom.categoria,
      desconto,
    );

    this.exibirMensagem(
      `Cupom aplicado! Você ganhou ${cupom.percentual}% de desconto.`,
      true,
    );
  }

  continuar(): void {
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
        // Salva o pedido e recupera os dados
        const pedidoSalvo = this.carrinhoService.salvarPedido();

        if (!pedidoSalvo) {
          return;
        }

        if (this.tipoPagar === 'app') {
          // Endereço para retornar ao Raízes do Nordeste
          const retorno = `${window.location.origin}/acompanhar-pedido?pedido=${pedidoSalvo.numero}`;

          // Envia número e valor do pedido
          const parametros = new URLSearchParams({
            pedido: pedidoSalvo.numero.toString(),
            valor: pedidoSalvo.total.toFixed(2),
            retorno: retorno,
          });

          // Redireciona para pagamento fictício
          window.location.href = `https://julianamiranda02.github.io/pagamento-ficticio/?${parametros.toString()}`;
        } else {
          // Pagamento ao receber ou retirar
          this.router.navigate(['/acompanhar-pedido']);
        }
      }
    });
  }
}
