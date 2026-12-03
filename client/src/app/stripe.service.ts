import { inject, Injectable, resource } from '@angular/core';
import { environment } from '../environments/environment';
import { CartService } from './core/services/cart.service';
import { HttpClient } from '@angular/common/http';
import { loadStripe } from '@stripe/stripe-js';
import { firstValueFrom } from 'rxjs';
import { Cart } from './shared/models/cart';


@Injectable({ providedIn: 'root' })
export class StripeService {
  private baseUrl = environment.apiUrl;
  private cartService = inject(CartService);
  private http = inject(HttpClient);
  

  private stripeResource = resource({
    loader: () => loadStripe(environment.stripePublicKey),
  });

  async createOrUpdatePaymentIntent() {
    console.log("This has been hit");

    const cart = this.cartService.cartResources.value();

    if (!cart) throw new Error('Problem with cart');

    const updatedCart = await firstValueFrom(
      this.http.post<Cart>(`${this.baseUrl}payments/${cart.id}`, {}),
    );
    this.cartService.cartResources.set(updatedCart);
    return updatedCart;
  }
}
