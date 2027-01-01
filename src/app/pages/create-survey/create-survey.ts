import { Component } from '@angular/core';
import { SurveyStatus } from '../../shared/survey-status/survey-status';
import { SecondaryButton } from '../../shared/secondary-button/secondary-button';
import { InputField } from '../../shared/input-field/input-field';
import { Delete } from '../../shared/delete/delete';
import { Dropdown } from '../../shared/dropdown/dropdown';
import { CreateQuestion } from '../../shared/create-question/create-question';
import { PrimaryButton } from '../../shared/primary-button/primary-button';

@Component({
  imports: [SurveyStatus, SecondaryButton, InputField, Delete, Dropdown, CreateQuestion, PrimaryButton],
  selector: 'app-create-survey',
  styleUrl: './create-survey.scss',
  templateUrl: './create-survey.html',
})
export class CreateSurvey { }
