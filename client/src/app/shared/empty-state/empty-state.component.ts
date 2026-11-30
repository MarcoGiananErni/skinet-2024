import { Component, inject, input, output } from '@angular/core';
import { BusyService } from '../../core/services/busy.service';
import { MatIcon } from '@angular/material/icon';
import { MatAnchor } from '@angular/material/button';
import { InputModalityDetector } from '@angular/cdk/a11y';

@Component({
  selector: 'app-empty-state',
  imports: [MatIcon, MatAnchor],
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss',
})
export class EmptyStateComponent {
  protected busyService = inject(BusyService);
  message = input.required<String>();
  icon = input.required<String>();
  action = output<void>();
  actionText = input.required<string>()

  onAction() {
    this.action.emit();
  }
}
