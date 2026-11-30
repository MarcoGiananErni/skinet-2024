import { Injectable, signal } from '@angular/core';
import { count } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BusyService {
  loading = signal(false);
  busyRequestCount = signal<number>(0);

  busy(){
    this.busyRequestCount.update(count => count +=1);
    this.loading.set(true);
  }

  idle(){
    this.busyRequestCount.update(count => count -=1);
    if(this.busyRequestCount() <= 0){
      this.busyRequestCount.set(0);
      this.loading.set(false);
    }
  }

}
