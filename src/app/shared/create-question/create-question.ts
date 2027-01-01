import { Component } from '@angular/core';
import { Delete } from '../delete/delete';
import { InputField } from '../input-field/input-field';
import { CheckBox } from '../check-box/check-box';

@Component({
  imports: [Delete, InputField, CheckBox],
  selector: 'app-create-question',
  styleUrl: './create-question.scss',
  templateUrl: './create-question.html',
})
export class CreateQuestion { }
