import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-case-study-card',
  imports: [TranslateModule],
  templateUrl: './case-study-card.component.html',
  styleUrl: './case-study-card.component.css',
})
export class CaseStudyCardComponent {
  @Input() icon!: string;
  @Input() categoryKey!: string;
  @Input() titleKey!: string;
  @Input() highlightKey!: string;
  @Input() descriptionKey!: string;
}
