import { Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';
export type ThemeColor = 'color-purple' | 'color-blue' | 'color-green' | 'color-red' | 'color-orange';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  public currentMode = signal<ThemeMode>('light');
  public currentColor = signal<ThemeColor>('color-purple');

  constructor() {
    this.applyTheme();
  }

  setMode(mode: ThemeMode) {
    this.currentMode.set(mode);
    this.applyTheme();
  }

  setColor(color: ThemeColor) {
    this.currentColor.set(color);
    this.applyTheme();
  }

  toggleMode() {
    this.setMode(this.currentMode() === 'light' ? 'dark' : 'light');
  }

  private applyTheme() {
    // Apply Mode
    if (this.currentMode() === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    // Apply Color
    const colors: ThemeColor[] = ['color-purple', 'color-blue', 'color-green', 'color-red', 'color-orange'];
    colors.forEach(c => document.body.classList.remove(c));
    document.body.classList.add(this.currentColor());
  }
}
