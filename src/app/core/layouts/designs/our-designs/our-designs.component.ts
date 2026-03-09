import { Component, Input } from '@angular/core';
import { DesignsCardComponent } from "../components/designs-card/designs-card.component";
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-our-designs',
  imports: [DesignsCardComponent, TranslateModule],
  templateUrl: './our-designs.component.html',
  styleUrl: './our-designs.component.css',
})
export class OurDesignsComponent {
  @Input() id!: string;
  ourDesigns = [
    {
      id: 'plumbing',
      titleKey: 'DESIGNS.PROTOTYPES.PLUMBING.TITLE',
      image: 'images/website-made/plumber-1.webp',
      descriptionKey: 'DESIGNS.PROTOTYPES.PLUMBING.DESC'
    },
    {
      id: 'electric',
      titleKey: 'DESIGNS.PROTOTYPES.ELECTRIC.TITLE',
      image: 'images/website-made/electric-1.webp',
      descriptionKey: 'DESIGNS.PROTOTYPES.ELECTRIC.DESC'
    },
    {
      id: 'painting',
      titleKey: 'DESIGNS.PROTOTYPES.PAINTING.TITLE',
      image: 'images/website-made/painter-1.webp',
      descriptionKey: 'DESIGNS.PROTOTYPES.PAINTING.DESC'
    },
    {
      id: 'handyman',
      titleKey: 'DESIGNS.PROTOTYPES.HANDYMAN.TITLE',
      image: 'images/website-made/handyman-1.webp',
      descriptionKey: 'DESIGNS.PROTOTYPES.HANDYMAN.DESC'
    },
    {
      id: 'roofing',
      titleKey: 'DESIGNS.PROTOTYPES.ROOFING.TITLE',
      image: 'images/website-made/roofer-1.webp',
      descriptionKey: 'DESIGNS.PROTOTYPES.ROOFING.DESC'
    }
  ];
}
