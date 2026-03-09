import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-card-service',
  imports: [TranslateModule],
  templateUrl: './card-service.component.html',
  styleUrl: './card-service.component.css',
})
export class CardServiceComponent {
  @Input() icon!: string;
  @Input() titleKey!: string;
  @Input() descriptionKey!: string;
  @Input() details: string[] = [];

  expanded = false;

  toggle() {
    this.expanded = !this.expanded;
  }
}
