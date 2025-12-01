import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-store',
  imports: [RouterModule],
  templateUrl: './store.html',
  styleUrl: './store.scss',
})
export class Store {
    Comprar(producto:string,precio:number){
      alert(producto+" "+precio); 
    }
}
