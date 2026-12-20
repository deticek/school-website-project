import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Informacije } from './components/informacije/informacije';
import { Kontakt } from './components/kontakt/kontakt';
import { Dejavnosti } from './components/dejavnosti/dejavnosti';
import { ActivityDetails } from './components/dejavnosti/activity-details/activity-details';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', component: Home},
    {path: 'informacije', component: Informacije},
    {path: 'kontakti', component: Kontakt},
    {path: 'dejavnosti', component: Dejavnosti},
    {path: 'dejavnosti/:id', component: ActivityDetails},
    {path: '**', component: NotFound}
];
