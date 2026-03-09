import { Component } from '@angular/core';
import { CardServiceComponent } from "../components/card-service/card-service.component";
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-services',
  imports: [CardServiceComponent, TranslateModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
})
export class ServicesComponent {
  services = [
    {
      icon: 'fa-users',
      titleKey: 'SERVICES.LIST.IT_STAFFING.TITLE',
      descriptionKey: 'SERVICES.LIST.IT_STAFFING.DESC',
      details: [
        'SERVICES.LIST.IT_STAFFING.DETAILS.SCREENING',
        'SERVICES.LIST.IT_STAFFING.DETAILS.SOURCING',
        'SERVICES.LIST.IT_STAFFING.DETAILS.PLACEMENTS'
      ]
    },
    {
      icon: 'fa-laptop-code',
      titleKey: 'SERVICES.LIST.WEB_DEV.TITLE',
      descriptionKey: 'SERVICES.LIST.WEB_DEV.DESC',
      details: [
        'SERVICES.LIST.WEB_DEV.DETAILS.WHATSAPP',
        'SERVICES.LIST.WEB_DEV.DETAILS.FORMS',
        'SERVICES.LIST.WEB_DEV.DETAILS.REVIEWS',
        'SERVICES.LIST.WEB_DEV.DETAILS.RESPONSIVE',
        'SERVICES.LIST.WEB_DEV.DETAILS.SEO'
      ]
    },
    {
      icon: 'fa-globe',
      titleKey: 'SERVICES.LIST.IT_CONSULTING.TITLE',
      descriptionKey: 'SERVICES.LIST.IT_CONSULTING.DESC',
      details: [
        'SERVICES.LIST.IT_CONSULTING.DETAILS.CLOUD',
        'SERVICES.LIST.IT_CONSULTING.DETAILS.ARCH',
        'SERVICES.LIST.IT_CONSULTING.DETAILS.AUTOMATION'
      ]
    },
    {
      icon: 'fa-chart-line',
      titleKey: 'SERVICES.LIST.MARKETING.TITLE',
      descriptionKey: 'SERVICES.LIST.MARKETING.DESC',
      details: [
        'SERVICES.LIST.MARKETING.DETAILS.GADS',
        'SERVICES.LIST.MARKETING.DETAILS.META',
        'SERVICES.LIST.MARKETING.DETAILS.FUNNELS',
        'SERVICES.LIST.MARKETING.DETAILS.CRO'
      ]
    }
  ];
}
