import { Component, inject, signal } from '@angular/core';
import { EmailValidator, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatInput } from '@angular/material/input';
import { MatFormField, MatLabel } from '@angular/material/select';
import { AccountService } from '../../../core/services/account.service';
import { Router } from '@angular/router';
import { LoginData } from '../../../shared/models/user';
import { form, FormField } from '@angular/forms/signals';
import { finalize } from 'rxjs';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatCard, MatFormField, MatInput, MatLabel, MatButton, FormField],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private accountService = inject(AccountService);
  private router = inject(Router);
  protected loading = signal(false);

  private redirectUrl = this.router.currentNavigation()?.extras?.state?.['attemptedUrl'] ??  '/shop'

  protected loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  protected loginForm = form(this.loginModel);

  onSubmit(event: Event){
    event.preventDefault();
    this.loading.set(true);
    this.accountService.login(this.loginModel()).pipe(
      finalize(() => this.loading.set(false)),
    ).subscribe({
      next: () => {
        this.accountService.userResources.reload();
        this.router.navigateByUrl(this.redirectUrl);
      },
      error: () =>{
        this.loading.set(false);
      }
    });
  }
}
