import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { CartService } from '../../app/core/services/cart.service';
import { SnackbarService } from '../../app/core/services/snackbar.service';
import { toObservable } from '@angular/core/rxjs-interop';
import { filter, firstValueFrom } from 'rxjs';

export const checkoutGuard: CanActivateFn = async(route, state) => {
  const cartService = inject(CartService);
  const snackbarService = inject(SnackbarService);

  const isLoading$ = toObservable(cartService.cartResources.isLoading);
  await firstValueFrom(isLoading$.pipe(filter(isLoading => !isLoading)));

  const cart = cartService.cartResources.value();
  if(!cart || cart.items.length === 0){
    snackbarService.error("Your cart is empty");
  }
  return true;
};
