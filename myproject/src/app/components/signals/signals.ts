import { Component,signal } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-signals',
  imports: [FormsModule],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class Signals {
userName=signal("")
}
