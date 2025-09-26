import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { SettingsService } from '../services/settings.service';

@Injectable({
  providedIn: 'root',
})
export class HaveSettingsGuard implements CanActivate {
  constructor(
    private settingsService: SettingsService,
    private router: Router
  ) {}

  canActivate(): boolean {
    const haveSettings = !!Object.keys(this.settingsService.get()).length;

    if (haveSettings) {
      return true;
    }

    this.router.navigate(['/settings']);
    return false;
  }
}
