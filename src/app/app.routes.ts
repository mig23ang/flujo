import { Routes } from '@angular/router';
import { FlujoPadreComponent } from './flujo-padre/flujo-padre';
import { HijoUnoComponent} from './hijo-uno/hijo-uno';
import { HijoDosComponent } from './hijo-dos/hijo-dos';

import { HijoTresComponent } from './hijo-tres/hijo-tres';

export const routes: Routes = [
    {
        path: 'flujo',
        component: FlujoPadreComponent,
        children: [
            { path: 'hijo-uno', component: HijoUnoComponent },
            { path: 'hijo-dos', component: HijoDosComponent },
            { path: 'hijo-tres', component: HijoTresComponent }
        ]
    },
    { path: '', redirectTo: '/flujo', pathMatch: 'full' }, // Redirige a la ruta del flujo
    { path: '**', redirectTo: '/flujo' } // Ruta comodín
];
