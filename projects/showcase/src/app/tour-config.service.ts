import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JoyrideService } from 'ngx-joyride';

export interface ThemeSwatch {
  name: string;
  hex: string;
}

export interface TourEventEntry {
  time: string;
  message: string;
}

export const THEME_SWATCHES: ThemeSwatch[] = [
  { name: 'Charcoal', hex: '#111827' },
  { name: 'Indigo', hex: '#4f46e5' },
  { name: 'Ocean', hex: '#0284c7' },
  { name: 'Emerald', hex: '#059669' },
  { name: 'Rose', hex: '#e11d48' },
  { name: 'Amber', hex: '#d97706' }
];

export const STEP_POSITIONS = ['top', 'right', 'bottom', 'left', 'center'] as const;
export type StepPositionOption = (typeof STEP_POSITIONS)[number];

@Injectable({ providedIn: 'root' })
export class TourConfigService {
  private _themeColor = '#111827';
  stepDefaultPosition: StepPositionOption = 'bottom';
  showCounter = true;
  showPrevButton = true;
  useCustomTexts = false;
  openIssueCount = 6;

  eventLog: TourEventEntry[] = [];

  constructor(
    private readonly joyrideService: JoyrideService,
    private readonly router: Router
  ) {
    this.syncCssTheme();
  }

  get themeColor(): string {
    return this._themeColor;
  }

  set themeColor(value: string) {
    this._themeColor = value;
    this.syncCssTheme();
  }

  private syncCssTheme(): void {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.style.setProperty('--tour-theme', this._themeColor);
    }
  }

  get customTexts() {
    return this.useCustomTexts
      ? { prev: 'Back', next: 'Continue', done: 'Finish' }
      : { prev: 'Prev', next: 'Next', done: 'Done' };
  }

  private pushEvent(message: string): void {
    const time = new Date().toTimeString().slice(0, 8);
    this.eventLog = [{ time, message }, ...this.eventLog].slice(0, 6);
  }

  private runTour(steps: string[], tourLabel: string): void {
    this.pushEvent(`Tour started — ${tourLabel}`);
    this.joyrideService
      .startTour({
        steps,
        themeColor: this.themeColor,
        backdropColor: '#111827',
        scrollOffset: 24,
        showCounter: this.showCounter,
        showPrevButton: this.showPrevButton,
        stepDefaultPosition: this.stepDefaultPosition,
        customTexts: this.customTexts
      })
      .subscribe({
        next: (stepInfo) => {
          const action = String(stepInfo.actionType || 'next').toLowerCase();
          this.pushEvent(`Step ${stepInfo.number}: ${stepInfo.name} (${action})`);
        },
        complete: () => {
          this.pushEvent('Tour completed');
        },
        error: () => {
          this.pushEvent('Tour closed');
        }
      });
  }

  private navigateOverviewThen(fn: () => void): void {
    const basePath = this.router.url.split('?')[0];
    if (basePath !== '/overview') {
      this.router.navigate(['/overview'], { queryParamsHandling: 'merge' }).then(() => {
        setTimeout(fn, 120);
      });
      return;
    }
    fn();
  }

  startFullTour(): void {
    const steps = [
      'tourControls@overview',
      'issueRow@overview',
      'createIssueBtn@overview',
      'velocityChart@analytics',
      'settingsSave@settings',
      'finishModal@overview'
    ];
    this.runTour(steps, `Full tour (${steps.length} steps)`);
  }

  startCenteredDemo(): void {
    this.navigateOverviewThen(() => this.runTour(['finishModal@overview'], 'Centered step'));
  }

  startCustomTemplateDemo(): void {
    this.navigateOverviewThen(() =>
      this.runTour(['createIssueBtn@overview'], 'Custom template preview')
    );
  }

  getGeneratedCode(): string {
    const lines = [
      'this.joyrideService.startTour({',
      '  steps: [',
      "    'tourControls@overview',",
      "    'issueRow@overview',",
      "    'createIssueBtn@overview',",
      "    'velocityChart@analytics',",
      "    'settingsSave@settings',",
      "    'finishModal@overview',",
      '  ],',
      `  themeColor: '${this.themeColor}',`,
      "  backdropColor: '#111827',",
      '  scrollOffset: 24,',
      `  stepDefaultPosition: '${this.stepDefaultPosition}',`,
      `  showCounter: ${this.showCounter},`,
      `  showPrevButton: ${this.showPrevButton},`
    ];
    if (this.useCustomTexts) {
      lines.push("  customTexts: { prev: 'Back', next: 'Continue', done: 'Finish' },");
    }
    lines.push('});');
    return lines.join('\n');
  }

  clearEvents(): void {
    this.eventLog = [];
  }
}
