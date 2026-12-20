import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  readonly id = input.required<string>();
  readonly number = input.required<string>();
  readonly title = input.required<string>();
}