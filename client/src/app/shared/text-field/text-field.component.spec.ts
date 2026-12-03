import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { form } from '@angular/forms/signals';

import { TextFieldComponent } from './text-field.component';

describe('TextFieldComponent', () => {
  let component: TextFieldComponent<string>;
  let fixture: ComponentFixture<TextFieldComponent<string>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextFieldComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextFieldComponent<string>);
    const name = TestBed.runInInjectionContext(() => form(signal('')));
    fixture.componentRef.setInput('field', name);
    fixture.componentRef.setInput('label', 'Name');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
