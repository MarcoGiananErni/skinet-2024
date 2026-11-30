import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-text-input',
  imports: [FormField, MatFormField, MatInput, MatError, MatLabel],
  templateUrl: './text-input.component.html',
  styleUrl: './text-input.component.scss',
})
export class TextInputComponent {
  readonly field = input.required<FieldTree<string>>();
  readonly label = input.required<string>();
  readonly type = input('text');
  readonly autocomplete = input.required<string>();

  protected readonly errorStateMatcher: ErrorStateMatcher = {
    isErrorState: () => {
      const state = this.field()();
      return state.touched() && state.invalid();
    },
  };
}
