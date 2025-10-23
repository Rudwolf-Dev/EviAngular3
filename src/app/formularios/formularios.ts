import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formularios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formularios.html',
  styleUrls: ['./formularios.css'],
})
export class Formularios {
  usuario: any = {};
  mostrar: boolean = false;
  submitForm() {
    // Aqui puedes enviar los datos del usuario a tu servidor o realizar otras acciones
    console.log('Formulario valido, datos del usuario:', this.usuario);
    this.mostrar = !this.mostrar;
  }
}
