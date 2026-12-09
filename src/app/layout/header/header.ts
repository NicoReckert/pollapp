import { Component } from '@angular/core';
import { Logo } from '../../shared/logo/logo';
import { PrimaryButton } from '../../shared/primary-button/primary-button';
import { SecondaryButton } from '../../shared/secondary-button/secondary-button';
import { FilterButton } from '../../shared/filter-button/filter-button';
import { SurveyStatus } from '../../shared/survey-status/survey-status';
import { Delete } from '../../shared/delete/delete';
import { Edit } from '../../shared/edit/edit';
import { CheckBox } from '../../shared/check-box/check-box';
import { Answear } from '../../shared/answear/answear';
import { HighlightsCard } from '../../shared/highlights-card/highlights-card';
import { Question } from '../../shared/question/question';
import { Results } from '../../shared/results/results';
import { SurveyView } from '../../shared/survey-view/survey-view';
import { InputField } from '../../shared/input-field/input-field';
import { DropdownMenu } from '../../shared/dropdown-menu/dropdown-menu';
import { Dropdown } from '../../shared/dropdown/dropdown';
import { DropdownFilter } from '../../shared/dropdown-filter/dropdown-filter';
import { CreateQuestion } from '../../shared/create-question/create-question';

@Component({
  imports: [Logo, PrimaryButton, SecondaryButton, FilterButton, SurveyStatus, Delete, Edit, CheckBox, Answear, HighlightsCard, Question, Results, SurveyView, InputField, DropdownMenu, Dropdown, DropdownFilter, CreateQuestion],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header { }