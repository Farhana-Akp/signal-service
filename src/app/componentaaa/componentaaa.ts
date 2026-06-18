import { Component } from '@angular/core';
import { Dataservice } from '../dataservice';

@Component({
  selector: 'app-componentaaa',
  standalone:true,
  imports: [],
  templateUrl: './componentaaa.html',
  styleUrl: './componentaaa.css',
})
export class Componentaaa {


constructor(public api:Dataservice){}

qnty():void{

  this.api.quantity.update(value=>value+1);

}



}
