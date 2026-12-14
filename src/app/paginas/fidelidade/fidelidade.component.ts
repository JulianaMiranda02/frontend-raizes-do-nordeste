import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Cupom {
  id: number;
  codigo: string;
  codigoBase: string;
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
      id: 0,
      codigo: 'J1325AD',
      codigoBase: 'J1325AD',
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
      id: 0,
      codigo: 'G1125AP',
      codigoBase: 'G1125AP',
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
      id: 0,
      codigo: 'F4525AK',
      codigoBase: 'F4525AK',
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
      id: 0,
      codigo: 'U1315HD',
      codigoBase: 'U1315HD',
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

  // Histórico de todos os cupons resgatados
  cuponsResgatados: Cupom[] = [];

  constructor(private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.atualizarPontos();
    this.carregarCupons();
  }

  // Recupera o saldo de pontos
  atualizarPontos(): void {
    this.pontos = Number(localStorage.getItem('pontosFidelidade')) || 0;
  }

  // Recupera o histórico e identifica cupons ainda disponíveis
  carregarCupons(): void {
    const cuponsSalvos = localStorage.getItem('cuponsFidelidade');

    if (cuponsSalvos) {
      const dados: Cupom[] = JSON.parse(cuponsSalvos)
       .filter((c: Cupom) => c.resgatado);

      this.cuponsResgatados = dados.map((salvo, indice) => {
        const base = this.cupons.find(
          (cupom) =>
            salvo.codigo === cupom.codigoBase ||
            salvo.codigo.startsWith(cupom.codigoBase + '-') ||
            salvo.codigoBase === cupom.codigoBase,
        );

        return {
          ...salvo,
          id: salvo.id || indice + 1,
          codigoBase: salvo.codigoBase || base?.codigoBase || salvo.codigo,
        };
      });
    }

    // Procura um cupom resgatado e ainda não utilizado para cada cartão
    this.cupons.forEach((cupom) => {
      cupom.codigo = cupom.codigoBase;
      cupom.resgatado = false;
      cupom.utilizado = false;

      const ativo = this.cuponsResgatados
        .filter(
          (c) =>
            c.codigoBase === cupom.codigoBase && c.resgatado && !c.utilizado,
        )
        .sort((a, b) => b.id - a.id)[0];

      if (ativo) {
        cupom.id = ativo.id;
        cupom.codigo = ativo.codigo;
        cupom.resgatado = true;
      }
    });
  }

  temPontosSuficientes(cupom: any): boolean {
    return this.pontos >= cupom.pontos;
  }

  // Salva os cupons
  salvarCupons(): void {
    localStorage.setItem(
      'cuponsFidelidade',
      JSON.stringify(this.cuponsResgatados),
    );
  }

  // Resgata um novo cupom com ID sequencial
  resgatarCupom(cupom: Cupom): void {
    if (cupom.resgatado && !cupom.utilizado) {
      return;
    }

    if (this.pontos < cupom.pontos) {
      this.snackBar.open('Você não possui pontos suficientes.', 'Fechar', {
        duration: 3000,
      });

      return;
    }

    // Gera o próximo ID
    const proximoId =
      this.cuponsResgatados.length > 0
        ? Math.max(...this.cuponsResgatados.map((c) => c.id)) + 1
        : 1;

    // Cria um novo código
    const novoCodigo = `${cupom.codigoBase}-${proximoId}`;

    // Desconta os pontos
    this.pontos -= cupom.pontos;

    localStorage.setItem('pontosFidelidade', this.pontos.toString());

    // Cria um novo registro sem apagar os anteriores
    const novoCupom: Cupom = {
      ...cupom,
      id: proximoId,
      codigo: novoCodigo,
      resgatado: true,
      utilizado: false,
    };

    this.cuponsResgatados.push(novoCupom);

    // Atualiza o cartão na tela
    cupom.id = proximoId;
    cupom.codigo = novoCodigo;
    cupom.resgatado = true;
    cupom.utilizado = false;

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
