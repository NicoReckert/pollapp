import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-highlights-card',
  styleUrl: './highlights-card.scss',
  templateUrl: './highlights-card.html',
})
export class HighlightsCard {
  @Input() category = '';
  @Input() title = '';
  @Input() deadline = '';
}