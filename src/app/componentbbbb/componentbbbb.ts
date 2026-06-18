import { Component } from '@angular/core';
import { Dataservice } from '../dataservice';

@Component({
  selector: 'app-componentbbbb',
  standalone:true,
  imports: [],
  templateUrl: './componentbbbb.html',
  styleUrl: './componentbbbb.css',
})
export class Componentbbbb {



  constructor(public api:Dataservice){}
}
