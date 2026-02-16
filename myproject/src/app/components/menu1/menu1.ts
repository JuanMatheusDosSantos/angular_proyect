import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-menu1',
  imports: [],
  templateUrl: './menu1.html',
  styleUrl: './menu1.css',
})
export class Menu1 {
title: string="Mi titulo 1: Menú principal"
  image:string="assets/images/tabibito.jpg"
  function(){
  alert("hola mundo")
  }
  sayHello(name:string){
  alert("hola "+name)
  }
  // mensaje:string="hola"
  mensaje = signal('');
  updateText(e:Event){
  // this.mensaje=(e.target as HTMLInputElement).value
    this.mensaje.set((e.target as HTMLInputElement).value)
  }
}
