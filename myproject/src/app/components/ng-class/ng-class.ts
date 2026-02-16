import { Component } from '@angular/core';
import {NgClass as ngclass} from '@angular/common';

@Component({
  selector: 'app-ng-class',
  standalone: true,
  imports: [ngclass],
  templateUrl: './ng-class.html',
  styleUrls: ['./ng-class.css'],
})
export class NgClass {
  className: string = 'highlight';
}

