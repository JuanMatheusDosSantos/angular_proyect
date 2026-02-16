import {Component, effect, signal} from '@angular/core';

@Component({
  selector: 'app-logger',
  imports: [],
  templateUrl: './logger.html',
  styleUrl: './logger.css',
})
export class Logger {
  message = signal('Inicializando...');
  constructor() {
    effect(() => {
      console.log(`Mensaje cambiado: ${this.message()}`);
    });
  }
}
