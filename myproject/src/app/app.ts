import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {Menu1} from './components/menu1/menu1';
import {Bananainbox} from './components/bananainbox/bananainbox';
import {Header} from './components/header/header';
import {Signals} from './components/signals/signals';
import {Controlflujo} from './components/controlflujo/controlflujo';
import {Counter} from './components/counter/counter';
import {Formulario} from './components/formulario/formulario';
import {Logger} from './components/logger/logger';
import {Parent} from './components/parent/parent';
import {ParentSignal} from './components/parent-signal/parent-signal';
import {UserComponent} from './components/user/user';
import {NgClass} from './components/ng-class/ng-class';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu1, Bananainbox, Header, Signals, Controlflujo, Counter, Formulario, Logger, Parent, ParentSignal, UserComponent, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myproject');
}
