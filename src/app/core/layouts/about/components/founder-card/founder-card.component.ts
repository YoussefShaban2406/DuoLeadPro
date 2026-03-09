import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-founder-card',
  imports: [NgClass, TranslateModule],
  templateUrl: './founder-card.component.html',
  styleUrl: './founder-card.component.css',
})
export class FounderCardComponent {
  @Input() name!: string;
  @Input() roleKey!: string;
  @Input() descriptionKey!: string;
  @Input() image!: string;
  @Input() linkedin!: string;
  @Input() email!: string;

  @Input() reverse: boolean = false;
}
