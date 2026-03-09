import { Injectable } from '@angular/core';
import type { TranslateService } from '@ngx-translate/core';

export type SupportedLang = 'en' | 'nl' | 'de' | 'ar';

@Injectable()
export class I18nService {
  private readonly storageKey = 'lang';

  readonly supportedLangs: readonly SupportedLang[] = ['en', 'nl', 'de', 'ar'] as const;
  readonly defaultLang: SupportedLang = 'en';

  init(translate: TranslateService): void {
    translate.addLangs([...this.supportedLangs]);
    translate.setDefaultLang(this.defaultLang);

    const saved = this.getSavedLang();
    const initial = this.isSupported(saved) ? saved : this.defaultLang;
    this.setLang(translate, initial);
  }

  setLang(translate: TranslateService, lang: SupportedLang): void {
    translate.use(lang);
    this.persistLang(lang);
    this.applyDocumentLang(lang);
  }

  getSavedLang(): SupportedLang | null {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return this.isSupported(raw) ? raw : null;
    } catch {
      return null;
    }
  }

  private persistLang(lang: SupportedLang): void {
    try {
      localStorage.setItem(this.storageKey, lang);
    } catch {
      // ignore (e.g. privacy mode)
    }
  }

  private applyDocumentLang(lang: SupportedLang): void {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  private isSupported(value: unknown): value is SupportedLang {
    return typeof value === 'string' && (this.supportedLangs as readonly string[]).includes(value);
  }
}

