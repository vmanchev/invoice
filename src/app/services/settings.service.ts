import { Injectable } from '@angular/core';
import { Settings } from '../models/settings.model';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private key = 'invoiceSettings';

  save(settings: Settings) {
    localStorage.setItem(this.key, JSON.stringify(settings));
  }

  get(): Settings {
    return localStorage.getItem(this.key)
      ? JSON.parse(localStorage.getItem(this.key) as string)
      : {};
  }
}
