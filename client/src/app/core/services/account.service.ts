import { computed, inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient, httpResource } from '@angular/common/http';
import { Address, LoginData, User } from '../../shared/models/user';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  baseUrl = environment.apiUrl;
  private http = inject(HttpClient);

  userResources = httpResource<User>(() => ({
    url: `${this.baseUrl}account/user-info`,
  }));
  currentUser = computed(() => this.userResources.hasValue() ? this.userResources.value() : null);

  login(values: LoginData) {
    return this.http.post<void>(this.baseUrl + 'login', values, {
      params: { useCookies: true },
    });
  }

  register(values: any) {
    return this.http.post(this.baseUrl + 'account/register', values);
  }

  logout() {
    return this.http.post(this.baseUrl + 'account/logout', {});
  }

  updateAddress(address: Address) {
    return this.http.post(this.baseUrl + 'account/address', address);
  }
}
