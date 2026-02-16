import {Component,signal} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-counter',
  imports: [
    FormsModule
  ],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter = signal(0)
  sumNum(){
    if(this.counter()==10){
      alert("no puedes seguir sumando")
      return
    }
    this.counter.update((v)=>v+1)
  }
  menosNum(){
    if (this.counter()==0){
      return
    }
    this.counter.update((v)=>v-1)
  }
}
