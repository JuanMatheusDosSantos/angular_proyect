import {Component, output} from '@angular/core';

@Component({
  selector: 'app-child-signal',
  imports: [],
  templateUrl: './child-signal.html',
  styleUrl: './child-signal.css',
})
export class ChildSignal {
  emittedMsg = output<string>();
  sendMsg() {
    this.emittedMsg.emit('Mensaje desde el hijo con Signals');
  }
}
