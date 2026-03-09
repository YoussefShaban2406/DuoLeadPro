import { Component, inject } from '@angular/core';
import { TestmonialCardComponent } from "../../../../shared/components/testmonial-card/testmonial-card.component";
import { RouterLink } from "@angular/router";
import { CaseStudyCardComponent } from "../../../../shared/components/case-study-card/case-study-card.component";
import { CountryPillComponent } from "../../../../shared/components/country-pill/country-pill.component";
import { ClientNetwork } from '../../../constants/client-network';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-landing-page',
  imports: [TestmonialCardComponent, RouterLink, CaseStudyCardComponent, CountryPillComponent, TranslateModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css',
})
export class LandingPageComponent {
  regions = ClientNetwork.regions;
}
