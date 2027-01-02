import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-secondary-button',
  styleUrl: './secondary-button.scss',
  templateUrl: './secondary-button.html',
})
export class SecondaryButton {
  @Input() variant: 'add' | 'cancel' | 'none' = 'none';

  get iconSrc(): string | null {
    if (this.variant === 'none') return null;

    return this.variant === 'add'
      ? '/assets/icons/add-question.svg'
      : '/assets/icons/cancel.svg';
  }

  get hasIcon(): boolean {
    return this.variant !== 'none';
  }
}