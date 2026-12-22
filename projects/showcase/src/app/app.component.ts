import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  STEP_POSITIONS,
  StepPositionOption,
  THEME_SWATCHES,
  TourConfigService
} from './tour-config.service';

@Component({
  selector: 'showcase-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly swatches = THEME_SWATCHES;
  readonly positions = STEP_POSITIONS;
  readonly installCmd = 'npm install ngx-joyride';

  installCopied = false;
  codeCopied = false;
  quickStartTab: 'template' | 'service' | 'module' = 'template';
  quickStartCopied = false;

  readonly quickStartSnippets: Record<'template' | 'service' | 'module', string> = {
    module: `import { JoyrideModule } from 'ngx-joyride';

@NgModule({
  imports: [JoyrideModule.forRoot()],
})
export class AppModule {}`,
    template: `<button
  joyrideStep="welcomeStep"
  title="Welcome aboard"
  text="Highlight any element with a single directive."
  stepPosition="bottom"
>
  Create project
</button>`,
    service: `import { JoyrideService } from 'ngx-joyride';

constructor(private readonly joyride: JoyrideService) {}

startTour() {
  this.joyride.startTour({
    steps: ['welcomeStep', 'chartStep@analytics'],
    themeColor: '#4f46e5',
    showCounter: true,
    showPrevButton: true,
  });
}`
  };

  constructor(
    public readonly config: TourConfigService,
    public readonly router: Router
  ) {}

  get activeRoutePath(): string {
    return this.router.url.replace(/^\//, '') || 'overview';
  }

  selectSwatch(hex: string): void {
    this.config.themeColor = hex;
  }

  selectPosition(pos: StepPositionOption): void {
    this.config.stepDefaultPosition = pos;
  }

  copyText(value: string, target: 'install' | 'code' | 'quickstart'): void {
    const done = () => {
      if (target === 'install') {
        this.installCopied = true;
        setTimeout(() => (this.installCopied = false), 1600);
      } else if (target === 'code') {
        this.codeCopied = true;
        setTimeout(() => (this.codeCopied = false), 1600);
      } else {
        this.quickStartCopied = true;
        setTimeout(() => (this.quickStartCopied = false), 1600);
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done).catch(done);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      done();
    }
  }
}
