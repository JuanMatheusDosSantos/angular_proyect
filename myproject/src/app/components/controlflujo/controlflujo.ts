import {Component, signal} from '@angular/core';

interface Libro {
  id: string;
  titulo: string;
  autor: string;
}
@Component({
  selector: 'app-controlflujo',
  imports: [],
  templateUrl: './controlflujo.html',
  styleUrl: './controlflujo.css',
})
export class Controlflujo {
  isLoggedIn = signal(false);

  items = signal(['Angular', 'React', 'Vue']);
// items: string[] = ['Angular', 'React', 'Vue'];
  libros: Libro[] = [
    { id: '1', titulo: 'La bestia', autor: 'Carmen Mola' },
    { id: '2', titulo: 'Últimos días en Berlín', autor: 'Paloma Sánchez‐Garnica' },
    { id: '3', titulo: 'El infinito en un junco', autor: 'Irene Vallejo' }
  ];

}

