import { MenuService } from './menu.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'raizes-do-nordeste';

  constructor(private menuService: MenuService){

  }

  ngOnInit() {
    this.menuService.HamburguerClick.subscribe(() => {
      console.log('AppComponent recebeu uma notificação do HamburguerClick')
    })
  }
}
