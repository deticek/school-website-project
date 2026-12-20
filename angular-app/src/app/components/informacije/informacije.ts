import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-informacije',
  imports: [FormsModule, RouterLink],
  templateUrl: './informacije.html',
  styleUrl: './informacije.css',
})
export class Informacije {
  protected readonly distance = signal<number | null>(null);
  protected readonly speed = signal<number | null>(null);
  protected readonly result = signal('Vnesi razdaljo in hitrost za oceno časa vožnje.');

  protected calculate(): void {
    const distance = this.distance();
    const speed = this.speed();

    if (distance === null || speed === null || distance <= 0 || speed <= 0) {
      this.result.set('Vnesi veljavno razdaljo in hitrost.');
      return;
    }

    const totalMinutes = Math.max(1, Math.round((distance / speed) * 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    this.result.set(
      `Ocenjen čas vožnje: ${hours} h ${minutes} min (približno ${totalMinutes} min).`
    );
  }
}