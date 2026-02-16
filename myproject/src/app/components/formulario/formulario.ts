import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-formulario',
  imports: [
    FormsModule
  ],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  name:string=""
  email:string=""
  message:string=""
  age:number|null=null
  validateForm() {
    if (!this.name) {
      alert(this.message = "el nombre es obligatorio")
      return
    }
    if (!this.email){
      alert(this.message="el email es obligatorio")
      return
    }
    if (!this.age){
      alert(this.message="la edad es obligatoria")
      return
    }
    return alert("se ha mandado el formulario")
  }
}
