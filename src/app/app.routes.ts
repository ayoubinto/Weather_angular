import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Calculs } from './calculs/calculs';
import { DirectivesExample } from './directives-example/directives-example';
import { PipeExemple } from './pipe-exemple/pipe-exemple';
import { Weather } from './weather/weather';
export const routes: Routes = [
    {path:'home' , component: Home},
    {path:"calcul", component: Calculs},
    {path : "directive" , component: DirectivesExample},
    { path : "pipe" , component: PipeExemple},
    {path:"weather",component:Weather},
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'
    }
];
