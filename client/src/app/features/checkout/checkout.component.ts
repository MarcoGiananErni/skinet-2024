import { Component } from '@angular/core';
import { CartComponent } from '../cart/cart.component';
import { OrderSummaryComponent } from '../../shared/components/order-summary/order-summary.component';
import {MatStepperModule} from '@angular/material/stepper';

@Component({
  selector: 'app-checkout',
  imports: [CartComponent, OrderSummaryComponent, MatStepperModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss',
})
export class CheckoutComponent {

}
