import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cards } from './cards/cards';

@Component({
  selector: 'app-dejavnosti',
  imports: [Cards, RouterLink],
  templateUrl: './dejavnosti.html',
  styleUrl: './dejavnosti.css',
})
export class Dejavnosti {}