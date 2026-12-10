import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Informacije } from './components/informacije/informacije';
import { Kontakt } from './components/kontakt/kontakt';
import { Dejavnosti } from './components/dejavnosti/dejavnosti';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', component: Home},
    {path: 'informacije', component: Informacije},
    {path: 'kontakti', component: Kontakt},
    {path: 'dejavnosti', component: Dejavnosti}
];
