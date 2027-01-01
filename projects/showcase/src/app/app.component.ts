import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { JoyrideDirective } from 'ngx-joyride';
import {
  STEP_POSITIONS,
  StepPositionOption,
  THEME_SWATCHES,
  TourConfigService
} from './tour-config.service';

type QuickStartTab = 'standalone' | 'template' | 'service' | 'module';

@Component({
  selector: 'showcase-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet, RouterLink, RouterLinkActive, JoyrideDirective],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  readonly swatches = THEME_SWATCHES;
  readonly positions = STEP_POSITIONS;
  readonly installCmd = 'npm install ngx-joyride';

  installCopied = false;
  liveCodeCopied = false;
  quickStartCopied = false;
  showCodeDrawer = false;
  quickStartTab: QuickStartTab = 'standalone';

  readonly quickStartSnippets: Record<QuickStartTab, string> = {
    standalone: `import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideJoyride } from 'ngx-joyride';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([]),
    provideJoyride(),
  ],
});

// In any standalone component:
// imports: [JoyrideDirective]`,
    template: `<button
  joyrideStep="welcomeStep"
  joyrideTitle="Create your first project"
  joyrideText="Highlight any element with a single directive."
  stepPosition="bottom"
>
  Create project
</button>`,
    service: `import { Component } from '@angular/core';
import { JoyrideDirective, JoyrideService } from 'ngx-joyride';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [JoyrideDirective],
  templateUrl: './app.component.html',
})
export class AppComponent {
  constructor(private readonly joyrideService: JoyrideService) {}

  startTour() {
    this.joyrideService.startTour({
      steps: ['welcomeStep', 'chartStep@analytics'],
      themeColor: '#111827',
      showCounter: true,
      showPrevButton: true,
    });
  }
}`,
    module: `import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { JoyrideModule } from 'ngx-joyride';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    JoyrideModule.forRoot(),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}`
  };

  constructor(
    public readonly config: TourConfigService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const qs = params.get('qs');
      if (qs === 'standalone' || qs === 'template' || qs === 'service' || qs === 'module') {
        this.quickStartTab = qs;
      }
    });
  }

  selectSwatch(hex: string): void {
    this.config.themeColor = hex;
  }

  selectPosition(pos: StepPositionOption): void {
    this.config.stepDefaultPosition = pos;
  }

  selectQuickStart(tab: QuickStartTab): void {
    this.quickStartTab = tab;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { qs: tab === 'standalone' ? null : tab },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  scrollToSection(event: Event, id: string): void {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  copyText(value: string, target: 'install' | 'live' | 'quickstart'): void {
    const done = () => {
      if (target === 'install') {
        this.installCopied = true;
        setTimeout(() => (this.installCopied = false), 1800);
      } else if (target === 'live') {
        this.liveCodeCopied = true;
        setTimeout(() => (this.liveCodeCopied = false), 1800);
      } else {
        this.quickStartCopied = true;
        setTimeout(() => (this.quickStartCopied = false), 1800);
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done).catch(done);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch (_err) {
        // ignore
      }
      document.body.removeChild(textarea);
      done();
    }
  }
}
