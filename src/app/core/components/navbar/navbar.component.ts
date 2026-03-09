import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { I18nService, SupportedLang } from '../../services/i18n.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, TranslateModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly translate = inject(TranslateService);
  private readonly i18n = inject(I18nService);

  themeMenuOpen = false;

  readonly langs: ReadonlyArray<{ code: SupportedLang; labelKey: string }> = [
    { code: 'en', labelKey: 'LANG.EN' },
    { code: 'nl', labelKey: 'LANG.NL' },
    { code: 'de', labelKey: 'LANG.DE' },
    { code: 'ar', labelKey: 'LANG.AR' }
  ];

  get currentLang(): SupportedLang {
    const lang = this.translate.currentLang ?? this.translate.defaultLang ?? this.i18n.defaultLang;
    return (this.i18n.supportedLangs as readonly string[]).includes(lang) ? (lang as SupportedLang) : this.i18n.defaultLang;
  }

  toggleThemeMenu() {
    this.themeMenuOpen = !this.themeMenuOpen;
  }

  setTheme(theme: string) {
    document.body.className = theme;
    this.themeMenuOpen = false;
  }

  setLang(lang: SupportedLang) {
    this.i18n.setLang(this.translate, lang);
  }
}
