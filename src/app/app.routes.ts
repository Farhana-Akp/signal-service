import { Routes } from '@angular/router';
import { Componentaaa } from './componentaaa/componentaaa';
import { Componentbbbb } from './componentbbbb/componentbbbb';

export const routes: Routes = [



    {path:'',component:Componentaaa,outlet:'left'},
    {path:'',component:Componentbbbb,outlet:'right'}
];
