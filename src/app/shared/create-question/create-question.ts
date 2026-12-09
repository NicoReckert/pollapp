import { Component } from '@angular/core';
import { Delete } from '../delete/delete';
import { InputField } from '../input-field/input-field';

@Component({
  imports: [Delete, InputField],
  selector: 'app-create-question',
  styleUrl: './create-question.scss',
  templateUrl: './create-question.html',
})
export class CreateQuestion { }
