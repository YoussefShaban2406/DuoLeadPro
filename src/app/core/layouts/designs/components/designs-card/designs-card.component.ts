import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-designs-card',
  imports: [TranslateModule],
  templateUrl: './designs-card.component.html',
  styleUrl: './designs-card.component.css',
})
export class DesignsCardComponent {
  @Input() id!: string;
  @Input() titleKey!: string;
  @Input() image!: string;
  @Input() descriptionKey!: string;
}
