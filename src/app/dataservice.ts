import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Dataservice {



  price=signal(130);
  quantity=signal(1);

  total=computed(()=>this.price()*this.quantity());
}
