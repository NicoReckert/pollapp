import { Component } from '@angular/core';
import { Logo } from '../../shared/logo/logo';
import { PrimaryButton } from '../../shared/primary-button/primary-button';
import { HighlightsCard } from '../../shared/highlights-card/highlights-card';
import { FilterButton } from '../../shared/filter-button/filter-button';
import { DropdownFilter } from '../../shared/dropdown-filter/dropdown-filter';
import { SurveyView } from '../../shared/survey-view/survey-view';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Logo, PrimaryButton, HighlightsCard, FilterButton, DropdownFilter, SurveyView, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}