import { Component } from '@angular/core';
import { CheckBox } from '../check-box/check-box';

@Component({
  imports: [CheckBox],
  selector: 'app-question',
  styleUrl: './question.scss',
  templateUrl: './question.html',
})
export class Question { }
