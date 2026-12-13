import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Cupom {
  codigo: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  pontos: number;
  percentual: number;
  categoria: string;
  resgatado: boolean;
  utilizado: boolean;
}

@Component({
  selector: 'app-fidelidade',
  templateUrl: './fidelidade.component.html',
  styleUrls: ['./fidelidade.component.css'],
})
export class FidelidadeComponent implements OnInit {
  pontos: number = 0;

  cupons: Cupom[] = [
    {
      codigo: 'J1325AD',
      titulo: '10% de Desconto',
      subtitulo: 'Na padaria',
      descricao: 'Válido para pães.',
      pontos: 700,
      percentual: 10,
      categoria: 'Pães',
      resgatado: false,
      utilizado: false,
    },
    {
      codigo: 'G1125AP',
      titulo: '15% de Desconto',
      subtitulo: 'Em todas tapiocas',
      descricao: 'Aproveite em nossas opções.',
      pontos: 900,
      percentual: 15,
      categoria: 'Tapioca',
      resgatado: false,
      utilizado: false,
    },
    {
      codigo: 'F4525AK',
      titulo: 'Frete grátis',
      subtitulo: 'Na entrega',
      descricao: 'Receba seu pedido sem pagar frete.',
      pontos: 1000,
      percentual: 0,
      categoria: 'frete',
      resgatado: false,
      utilizado: false,
    },
    {
      codigo: 'U1315HD',
      titulo: '5% de Desconto',
      subtitulo: 'Na nossas bebidas',
      descricao: 'Válido para bebidas.',
      pontos: 300,
      percentual: 5,
      categoria: 'Bebidas',
      resgatado: false,
      utilizado: false,
    },
  ];

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.atualizarPontos();
    this.carregarCupons();
  }

  // Recupera o saldo de pontos
  atualizarPontos(): void {
    this.pontos = Number(localStorage.getItem('pontosFidelidade')) || 0;
  }

  // Recupera os cupons salvos
  carregarCupons(): void {
    const cuponsSalvos = localStorage.getItem('cuponsFidelidade');

    if (cuponsSalvos) {
      const dados: Cupom[] = JSON.parse(cuponsSalvos);

      this.cupons.forEach((cupom) => {
        const salvo = dados.find((c) => c.codigo === cupom.codigo);

        if (salvo) {
          cupom.resgatado = salvo.resgatado;
          cupom.utilizado = salvo.utilizado;
        }
      });
    }
    // Atualiza as categorias e demais informações dos cupons salvos
    this.salvarCupons();
  }

  temPontosSuficientes(cupom: any): boolean {
    return this.pontos >= cupom.pontos;
  }

  // Salva os cupons
  salvarCupons(): void {
    localStorage.setItem('cuponsFidelidade', JSON.stringify(this.cupons));
  }

  // Resgata o cupom
  resgatarCupom(cupom: Cupom): void {
    if (cupom.resgatado) {
      return;
    }

    if (this.pontos < cupom.pontos) {
      this.snackBar.open('Você não possui pontos suficientes.', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Desconta os pontos
    this.pontos -= cupom.pontos;

    localStorage.setItem('pontosFidelidade', this.pontos.toString());

    // Libera o cupom
    cupom.resgatado = true;

    this.salvarCupons();

    this.snackBar.open('Cupom resgatado com sucesso!', 'Fechar', {
      duration: 3000,
    });
  }

  // Copia o código do cupom
  copiarCupom(codigo: string): void {
    navigator.clipboard
      .writeText(codigo)
      .then(() => {
        this.snackBar.open('Código copiado!', 'Fechar', {
          duration: 2000,
        });
      })
      .catch(() => {
        this.snackBar.open('Não foi possível copiar o código.', 'Fechar', {
          duration: 3000,
        });
      });
  }
}

// Falta implementar o resgate e o desconto dos pontos.
// Não esquecer implementar no pagar pelo app (salvar pontos) por enquanto so fazemos  salvar pontos quando é pagar ao receber..
