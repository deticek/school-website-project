import { Component } from '@angular/core';

interface Activity {
  title: string;
  description: string;
  freeSpots: number;
}

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {
  protected readonly activities: Activity[] = [
    {
      title: 'Skupna vožnja',
      description: 'Predlog za vožnjo po okolici z drugimi ljubitelji Tomosov.',
      freeSpots: 4,
    },
    {
      title: 'Druženje v Laporju',
      description: 'Priložnost za spoznavanje članov in pogovor o mopedih.',
      freeSpots: 0,
    },
    {
      title: 'Tomosove zgodbe',
      description: 'Izmenjava spominov, izkušenj in zanimivosti o mopedih Tomos.',
      freeSpots: 6,
    },
    {
      title: 'Predstavitev mopeda',
      description: 'Člani lahko predstavijo svoj moped in njegovo zgodbo.',
      freeSpots: 3,
    },
    {
      title: 'Načrtovanje izleta',
      description: 'Ideja za skupno načrtovanje prihodnje poti s Tomosi.',
      freeSpots: 8,
    },
    {
      title: 'Načrtovanje izleta dodano',
      description: 'Ideja za skupno načrtovanje prihodnje poti s Tomosi.',
      freeSpots: 8,
    },
  ];
}