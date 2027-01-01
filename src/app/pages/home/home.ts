import { Component } from '@angular/core';
import { Logo } from '../../shared/logo/logo';
import { PrimaryButton } from '../../shared/primary-button/primary-button';

@Component({
  imports: [Logo, PrimaryButton],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}