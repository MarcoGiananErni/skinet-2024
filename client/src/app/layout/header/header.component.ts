import { Component, inject } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { BusyService } from '../../core/services/busy.service';
import { MatProgressBar } from '@angular/material/progress-bar';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AccountService } from '../../core/services/account.service';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';

@Component({
  selector: 'app-header',
  imports: [
    MatIcon,
    MatButton,
    MatBadge,
    MatProgressBar,
    RouterLink,
    RouterLinkActive,
    MatMenu,
    MatMenuTrigger,
    MatDivider,
    MatMenuItem,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected busyService = inject(BusyService);
  protected cartService = inject(CartService);
  protected accountService = inject(AccountService);
  protected router = inject(Router);


  logout(){
    this.accountService.logout().subscribe({
      next: () => {
        this.accountService.userResources.set(undefined);
        void this.router.navigateByUrl('/');
        
      }
    })
  }

  // ngInit() {
  //   console.log('Current User: ', this.accountService.currentUser());
  // }

  // logout() {
  //   this.accountService.logout().subscribe({
  //     next: () => {
  //       this.accountService.userResources.set(undefined);
  //       this.router.navigateByUrl('/');
  //     },
  //   });
  // }
}
