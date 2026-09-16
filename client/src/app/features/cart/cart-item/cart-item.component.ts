import { Component, input, OnInit } from '@angular/core';
import { Cart, CartItem } from '../../../shared/models/cart';
import { RouterLink } from "@angular/router";
import { MatButton, MatButtonModule, MatIconButton } from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart-item',
  imports: [
    RouterLink,
    MatButton,
    MatIconButton,
    MatIcon,
    CurrencyPipe,
    MatButtonModule,
    CommonModule
],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss',
})
export class CartItemComponent implements OnInit{

  item = input.required<CartItem>()
  
  ngOnInit(): void {
    
  }

}
