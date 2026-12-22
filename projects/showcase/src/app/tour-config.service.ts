import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { JoyrideService } from 'ngx-joyride';

export interface ThemeSwatch {
  name: string;
  hex: string;
}

export interface TourEventEntry {
  time: string;
  label: string;
  detail: string;
}

export const THEME_SWATCHES: ThemeSwatch[] = [
  { name: 'Indigo', hex: '#4f46e5' },
  { name: 'Ocean', hex: '#0284c7' },
  { name: 'Emerald', hex: '#059669' },
  { name: 'Rose', hex: '#e11d48' },
  { name: 'Amber', hex: '#d97706' },
  { name: 'Slate', hex: '#1e293b' }
];

export const STEP_POSITIONS = ['top', 'right', 'bottom', 'left', 'center'] as const;
export type StepPositionOption = (typeof STEP_POSITIONS)[number];

@Injectable({ providedIn: 'root' })
export class TourConfigService {
  themeColor = '#4f46e5';
  stepDefaultPosition: StepPositionOption = 'bottom';
  showCounter = true;
  showPrevButton = true;
  useCustomTexts = false;

  eventLog: TourEventEntry[] = [];

  constructor(
    private readonly joyrideService: JoyrideService,
    private readonly router: Router
  ) {}

  get customTexts() {
    return this.useCustomTexts
      ? { prev: 'Back', next: 'Continue', done: 'Finish' }
      : undefined;
  }

  private pushEvent(label: string, detail: string): void {
    const now = new Date();
    const time = now.toTimeString().slice(0, 8);
    this.eventLog = [{ time, label, detail }, ...this.eventLog].slice(0, 6);
  }

  private runTour(steps: string[], tourLabel: string): void {
    this.pushEvent('Tour started', tourLabel);
    const options: any = {
      steps,
      themeColor: this.themeColor,
      showCounter: this.showCounter,
      showPrevButton: this.showPrevButton,
      stepDefaultPosition: this.stepDefaultPosition
    };
    if (this.customTexts) {
      options.customTexts = this.customTexts;
    }

    this.joyrideService.startTour(options).subscribe({
      next: (stepInfo) => {
        this.pushEvent(
          `Step ${stepInfo.number}`,
          `${stepInfo.name} (${stepInfo.actionType})`
        );
      },
      complete: () => {
        this.pushEvent('Tour complete', 'All steps finished');
      },
      error: (err) => {
        this.pushEvent('Error', String(err));
      }
    });
  }

  startFullTour(): void {
    const steps = [
      'playgroundCard@overview',
      'kpiRevenue@overview',
      'customCard@overview',
      'analyticsChart@analytics',
      'settingsSave@settings',
      'finishModal@overview'
    ];
    this.runTour(steps, 'Full multi-route tour (6 steps)');
  }

  startCenteredDemo(): void {
    if (this.router.url !== '/overview') {
      this.router.navigate(['/overview']).then(() => {
        setTimeout(() => this.runTour(['finishModal@overview'], 'Centered modal step'), 120);
      });
      return;
    }
    this.runTour(['finishModal@overview'], 'Centered modal step');
  }

  startCustomTemplateDemo(): void {
    if (this.router.url !== '/overview') {
      this.router.navigate(['/overview']).then(() => {
        setTimeout(() => this.runTour(['customCard@overview'], 'Custom template step'), 120);
      });
      return;
    }
    this.runTour(['customCard@overview'], 'Custom template step');
  }

  getGeneratedCode(): string {
    const lines = [
      `this.joyrideService.startTour({`,
      `  steps: [`,
      `    'playgroundCard@overview',`,
      `    'kpiRevenue@overview',`,
      `    'customCard@overview',`,
      `    'analyticsChart@analytics',`,
      `    'settingsSave@settings',`,
      `    'finishModal@overview',`,
      `  ],`,
      `  themeColor: '${this.themeColor}',`,
      `  stepDefaultPosition: '${this.stepDefaultPosition}',`,
      `  showCounter: ${this.showCounter},`,
      `  showPrevButton: ${this.showPrevButton},`
    ];
    if (this.useCustomTexts) {
      lines.push(
        `  customTexts: {`,
        `    prev: 'Back',`,
        `    next: 'Continue',`,
        `    done: 'Finish',`,
        `  },`
      );
    }
    lines.push(`});`);
    return lines.join('\n');
  }

  clearEvents(): void {
    this.eventLog = [];
  }
}
