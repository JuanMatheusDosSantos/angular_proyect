import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';



@Component({
  selector: 'app-bananainbox',
  imports: [FormsModule],
  templateUrl: './bananainbox.html',
  styleUrl: './bananainbox.css',
})
export class Bananainbox {
  userName:string=""
}
