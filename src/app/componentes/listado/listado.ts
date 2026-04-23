import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado.html',
  styleUrl: './listado.css'
})
export class Listado {
  @HostBinding('class') hostClass = 'container mt-4';

  titulo: string = 'Listado de tecnologías del proyecto Angular';
  descripcion: string = 'Aplicación SPA básica desarrollada con Angular, Bootstrap y TypeScript';

  elementos: string[] = ['Angular', 'Bootstrap', 'TypeScript', 'Componentes'];

  agregarElemento(nuevo: string) {
    const texto = nuevo.trim();
    if (texto) {
      this.elementos.push(texto);
    }
  }
}