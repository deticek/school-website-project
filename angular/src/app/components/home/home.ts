import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Card } from './card/card';

@Component({
  selector: 'app-home',
  imports: [Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  protected readonly greeting = signal('');
  protected readonly time = signal('');
  protected readonly dateTime = signal('');

  private intervalId?: number;

  private readonly clockFormatter = new Intl.DateTimeFormat('sl-SI', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });

  ngOnInit(): void {
    this.update();
    this.intervalId = window.setInterval(() => this.update(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId !== undefined) {
      window.clearInterval(this.intervalId);
    }
  }

  private update(): void {
    const now = new Date();
    const hour = now.getHours();
    // const hour = 23; // za testiranje

    this.greeting.set(this.getGreeting(hour));
    this.time.set(this.clockFormatter.format(now));
    this.dateTime.set(now.toISOString());
  }

  private getGreeting(hour: number): string {
    if (hour < 12) {
      return 'Dobro jutro';
    } else if (hour < 18) {
      return 'Dober dan';
    } else if (hour > 19 && hour <= 22) {
      return 'Lahko noč';
    } else {
      return 'Dober večer';
    }
  }
}