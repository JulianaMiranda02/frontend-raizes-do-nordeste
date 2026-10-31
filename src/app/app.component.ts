import { MatDrawer } from '@angular/material/sidenav';
import { MenuService } from './services/menu.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'raizes-do-nordeste';
  @ViewChild('drawer') drawer!: MatDrawer;

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.menuService.HamburguerClick.subscribe(() => {
      this.drawer.toggle();
    });
  }
  
  // fechar menu toggle quando clicar nos links
  fecharMenu() {
    this.drawer.toggle();
  }
}
