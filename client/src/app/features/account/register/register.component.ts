import { Component, inject, input, signal } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { Router } from '@angular/router';
import { every, firstValueFrom } from 'rxjs';
import { AccountService } from '../../../core/services/account.service';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { TextInputComponent } from '../../../shared/components/text-input/text-input.component';
import { RegisterData } from '../../../shared/models/user';
import { MatFormField, MatLabel } from '@angular/material/select';
import { MatInput } from '@angular/material/input';
import { TextFieldComponent } from '../../../shared/text-field/text-field.component';

@Component({
  selector: 'app-register',
  imports: [
    MatCard,
    MatButton,
    TextInputComponent,
    MatFormField,
    MatLabel,
    MatFormField,
    FormField,
    MatInput,
    TextFieldComponent
],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  private accountService = inject(AccountService);
  private router = inject(Router);
  private snack = inject(SnackbarService);
  protected validationErrors = signal<string[]>([]);
  protected loading = signal(false);

  private registerModel = signal<RegisterData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });

  protected registerForm = form(this.registerModel, (path) => {
    required(path.firstName, { message: 'First name is required' });
    required(path.lastName, { message: 'Last name is required' });
    required(path.email, { message: 'Email is required' });
    required(path.password, { message: 'Password is required' });
    email(path.email, { message: 'Email is invalid' });
  });

  onSubmit(event: Event) {
    event.preventDefault();
    this.loading.set(true);
    this.accountService.register(this.registerModel()).subscribe({
      next: () => {
        this.snack.success('Registration succesful - you can now login');
        void this.router.navigateByUrl('/account/login');
      },
      error: (error) => {
        if (Array.isArray(error)) {
          this.validationErrors.set(error);
        }
        this.loading.set(false);
      },
    });
  }
}
