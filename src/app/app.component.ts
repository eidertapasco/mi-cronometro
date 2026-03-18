import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})


export class AppComponent implements OnDestroy{
  
  segundos: number = 0;

  corriendo: boolean = false;

  // El tipo Observable<number> significa: un Observable que emite números
  cronometroObservable: Observable<number> | null = null;

  // 'suscripcion' es la conexión entre el Observable y nuestra pantalla
  suscripcion: Subscription | null = null;

 // Funcion que se llama cuando el usuario hace clic en "Empezar"
 empezar(): void {
  if (this.corriendo) return;
  
  this.corriendo = true;

  // Implementamos el patron observer
  this.cronometroObservable = new Observable<number>(observer => {

    const intervalo = setInterval(() => {
      this.segundos++; // Incrementamos el contador
      observer.next(this.segundos); // Notificamos el nuevo valor
    }, 1000);

    return () => clearInterval(intervalo);
  });

  this.suscripcion = this.cronometroObservable.subscribe(_valor => {
    // Angular actualiza la pantalla automáticamente cuando cambia 'this.segundos'
  });
 }

 pausar(): void {
  if (this.suscripcion) {
    this.suscripcion.unsubscribe() // Cancelamos la suscripción
    this.suscripcion = null;
  }
  this.corriendo = false; // Para poder empezar dede aca
 }

 reiniciar(): void {
  if (this.suscripcion) {
    this.suscripcion.unsubscribe(); // ← Cancelamos la suscripción
    this.suscripcion = null;
  }
  this.segundos = 0; // Reiniciamos el contador
  this.corriendo = false; // Permitimos volver a empezar
 }

 /*Angular llama esta función automáticamente cuando el componente
  se destruye (por ejemplo, cuando cierro la página).*/
  ngOnDestroy(): void {
    if (this.suscripcion) {
      this.suscripcion.unsubscribe();
    }
  }

  // Funcion que convierte los segundos en formato MM:SS
  formatearTiempo(): String {
    const minutos = Math.floor(this.segundos / 60);
    const segs = this.segundos % 60;
    return `${String(minutos).padStart(2, '0')}:${String(segs).padStart(2, '0')}`;
  }
}
