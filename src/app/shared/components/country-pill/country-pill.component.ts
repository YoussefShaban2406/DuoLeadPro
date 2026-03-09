import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-country-pill',
  imports: [],
  templateUrl: './country-pill.component.html',
  styleUrl: './country-pill.component.css',
})
export class CountryPillComponent {
  @Input() label!: string;
}
