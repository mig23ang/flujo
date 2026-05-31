import { Routes } from '@angular/router';
import { FlujoPadreComponent } from './flujo-padre/flujo-padre';
import { HijoUnoComponent} from './hijo-uno/hijo-uno';
import { HijoDosComponent } from './hijo-dos/hijo-dos';
import { HijoTresComponent } from './hijo-tres/hijo-tres';
import { FuaComponent } from './fua/fua';

export const routes: Routes = [
    { path: 'flujo', component: FlujoPadreComponent },
    { path: 'hijo-uno', component: HijoUnoComponent },
    { path: 'hijo-dos', component: HijoDosComponent },
    { path: 'hijo-tres', component: HijoTresComponent },
    { path: 'fua', component: FuaComponent },
    { path: '', redirectTo: '/flujo', pathMatch: 'full' },
    { path: '**', redirectTo: '/flujo' }
];
