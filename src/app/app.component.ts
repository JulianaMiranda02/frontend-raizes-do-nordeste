import { MatDrawer } from '@angular/material/sidenav';
import { MenuService } from './services/menu.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  

  title = 'raizes-do-nordeste';
  @ViewChild('drawer') drawer!: MatDrawer;

  constructor(private menuService: MenuService, private router: Router) {}

  get nomeUsuario(): string {
    const usuario = JSON.parse(
      localStorage.getItem('usuarioLogado') || 'null'
    );

      return usuario ? usuario.nome.split(' ')[0] : '';
  }

  // Verifica se o usuário está logado
  get estaLogado(): boolean {
    return !!localStorage.getItem('usuarioLogado');
  }


  ngOnInit() {
    this.menuService.HamburguerClick.subscribe(() => {
      this.drawer.toggle();
    });
  }

  // fechar menu toggle quando clicar nos links
  fecharMenu() {
    this.drawer.toggle();
  }

 sair() {
    localStorage.removeItem('usuarioLogado');
    this.drawer.close();
    this.router.navigate(['/cardapio']);
  }

}
