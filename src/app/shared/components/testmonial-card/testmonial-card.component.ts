import { NgClass, NgForOf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-testmonial-card',
  imports: [NgClass, NgForOf, TranslateModule],
  templateUrl: './testmonial-card.component.html',
  styleUrl: './testmonial-card.component.css',
})
export class TestmonialCardComponent {
  @Input() name!: string;
  @Input() date!: string;
  @Input() avatar!: string;
  @Input() avatarColor: string = 'bg-indigo-600';
  @Input() rating: number = 5;
  @Input() description!: string;
  @Input() fullReview!: string;
  @Input() modalId!: string;

}
