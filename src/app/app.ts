import { Component } from '@angular/core';
import { Listado } from './componentes/listado/listado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Listado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}