import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { User } from '../../shared/models/user';
import { Address } from '../../shared/models/user';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  baseUrl = environment.apiUrl;
  private http = inject(HttpClient);
  currentUser = signal<User | null>(null);

  login(values: any) {
    const params = new HttpParams().set('useCookies', 'true');

    return this.http.post<User>(this.baseUrl + 'login', values, {
      params,
      withCredentials: true,
    });
  }

  register(values: any) {
    return this.http.post(this.baseUrl + 'account/register', values);
  }

  getUserInfo() {
    return this.http
      .get<User>(this.baseUrl + 'account/user-info', { withCredentials: true })
      .subscribe({
        next: (user) => {
          console.log("this is the user info: ", user)
          this.currentUser.set(user)
        },
      });
  }

  logout() {
    return this.http.post(this.baseUrl + 'account/logout', {}, {withCredentials: true});
  }

  updateAddress(address: Address) {
    return this.http.post(this.baseUrl + 'account/address', address);
  }
}
