import { Component, input } from '@angular/core';
import { Field, FormField } from '@angular/forms/signals';
import { MatInput } from '@angular/material/input';
import { MatError, MatFormField, MatLabel } from '@angular/material/select';

@Component({
  selector: 'app-text-field',
  imports: [FormField, MatFormField, MatLabel, MatInput, MatError],
  templateUrl: './text-field.component.html',
  styleUrl: './text-field.component.scss',
})
export class TextFieldComponent<T extends string | number | boolean | Date | null> {
  field = input.required<Field<T>>();
  label = input.required<String>();
  type = input('text');
  placeholder = input('');

  
}
