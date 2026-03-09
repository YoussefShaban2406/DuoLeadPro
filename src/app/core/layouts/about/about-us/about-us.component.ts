import { Component } from '@angular/core';
import { FounderCardComponent } from "../components/founder-card/founder-card.component";
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-about-us',
  imports: [FounderCardComponent, TranslateModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css',
})
export class AboutUsComponent {

}
