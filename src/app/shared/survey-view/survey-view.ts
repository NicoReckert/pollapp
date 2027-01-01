import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-survey-view',
  styleUrl: './survey-view.scss',
  templateUrl: './survey-view.html',
})
export class SurveyView {
  @Input() category = '';
  @Input() title = '';
  @Input() deadline = '';
}
