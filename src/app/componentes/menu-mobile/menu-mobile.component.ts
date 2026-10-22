import { MenuService } from '../../services/menu.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-mobile',
  templateUrl: './menu-mobile.component.html',
  styleUrls: ['./menu-mobile.component.css']
})

export class MenuMobileComponent { 

  constructor(private menuService: MenuService){

  }

  clicouHamburguer(){
    this.menuService.HamburguerClick.next();
  }

  clicouCarrinho(){
    
  }
}
