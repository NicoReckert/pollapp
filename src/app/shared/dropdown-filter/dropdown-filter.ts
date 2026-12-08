import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-dropdown-filter',
  styleUrl: './dropdown-filter.scss',
  templateUrl: './dropdown-filter.html',
})
export class DropdownFilter {
  isOpen = false;

  get arrowIcon(): string {
    return this.isOpen
      ? '/assets/icons/dropdown-arrow-up-grey.svg'
      : '/assets/icons/dropdown-arrow-down.svg';
  }

  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }
}
