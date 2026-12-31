import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JoyrideDirective } from 'ngx-joyride';

interface ReleaseEntry {
  version: string;
  env: 'Production' | 'Staging';
  status: 'Healthy' | 'Degraded';
  sha: string;
  time: string;
  notes: string;
}

@Component({
  selector: 'showcase-analytics',
  standalone: true,
  imports: [CommonModule, JoyrideDirective],
  template: `
    <div class="view-head">
      <div class="view-head__title">
        <h3>Activity</h3>
      </div>
    </div>

    <section
      joyrideStep="velocityChart"
      joyrideTitle="Navigate across routes"
      joyrideText="Using stepName@route automatically navigates Angular Router views before measuring the target element."
    >
      <div class="pane-head">
        <div class="pane-head__title">
          <h4>Cycle velocity</h4>
          <span class="muted">Last 7 days</span>
        </div>
        <div class="chart-legend" aria-hidden="true">
          <span class="chart-legend__item"><span class="legend-swatch legend-swatch--closed"></span>Closed</span>
          <span class="chart-legend__item"><span class="legend-swatch legend-swatch--opened"></span>Opened</span>
        </div>
      </div>

      <div class="bar-chart" role="img" aria-label="Cycle velocity bar chart over the last 7 days">
        <div class="bar-day" *ngFor="let day of days">
          <div class="bar-pair">
            <div class="bar-col">
              <span class="bar-val">{{ day.closed }}</span>
              <div class="bar bar--closed" [style.height.px]="barHeight(day.closed)"></div>
            </div>
            <div class="bar-col">
              <span class="bar-val">{{ day.opened }}</span>
              <div class="bar bar--opened" [style.height.px]="barHeight(day.opened)"></div>
            </div>
          </div>
          <span class="bar-date">{{ day.date }}</span>
        </div>
      </div>
    </section>

    <hr class="hairline" />

    <section>
      <div class="pane-head">
        <h4>Recent releases</h4>
      </div>

      <div class="list-table" role="list">
        <div class="list-item" role="listitem" *ngFor="let rel of releases">
          <button
            type="button"
            class="list-row"
            [attr.aria-expanded]="expandedVersion === rel.version"
            (click)="toggleRelease(rel.version)"
          >
            <span class="release-version">{{ rel.version }}</span>
            <span class="release-env">{{ rel.env }}</span>
            <span class="release-status">
              <span *ngIf="rel.status === 'Degraded'; else healthyText" class="badge badge--degraded">Degraded</span>
              <ng-template #healthyText>Healthy</ng-template>
            </span>
            <span class="release-sha">{{ rel.sha }}</span>
            <span class="list-row__time">{{ rel.time }}</span>
            <span class="list-row__chevron" aria-hidden="true">{{ expandedVersion === rel.version ? '⌄' : '›' }}</span>
          </button>

          <div class="list-detail list-detail--flush" *ngIf="expandedVersion === rel.version">
            <p class="list-detail__desc">{{ rel.notes }}</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .pane-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }
    .pane-head__title {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .pane-head h4 {
      font-size: 14px;
      font-weight: 600;
    }
    .chart-legend {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      font-size: 12px;
      color: var(--text-muted);
    }
    .chart-legend__item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .legend-swatch {
      width: 8px;
      height: 8px;
      border-radius: 2px;
    }
    .legend-swatch--closed {
      background: var(--text-primary);
    }
    .legend-swatch--opened {
      background: var(--border-strong);
    }
    .bar-chart {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 16px;
      align-items: end;
      height: 152px;
      padding: 18px 8px 0;
      border-bottom: 1px solid var(--border);
    }
    .bar-day {
      display: flex;
      flex-direction: column;
      align-items: center;
      height: 100%;
      justify-content: flex-end;
      gap: 8px;
    }
    .bar-pair {
      display: flex;
      align-items: flex-end;
      gap: 5px;
      height: 112px;
    }
    .bar-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      gap: 3px;
      height: 100%;
    }
    .bar-val {
      font-size: 11px;
      color: var(--text-muted);
      line-height: 1;
    }
    .bar {
      width: 14px;
      border-radius: 3px 3px 0 0;
    }
    .bar--closed {
      background: var(--text-primary);
    }
    .bar--opened {
      background: var(--border-strong);
    }
    .bar-date {
      font-size: 11.5px;
      color: var(--text-muted);
      padding-bottom: 8px;
    }
    .release-version {
      font-family: var(--font-mono);
      font-size: 13px;
      font-weight: 500;
      width: 66px;
      flex-shrink: 0;
    }
    .release-env {
      font-size: 13px;
      color: var(--text-secondary);
      width: 88px;
      flex-shrink: 0;
    }
    .release-status {
      flex: 1 1 auto;
      min-width: 90px;
      font-size: 13px;
      color: var(--text-muted);
    }
    .release-sha {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--text-muted);
      width: 72px;
      text-align: right;
      flex-shrink: 0;
    }
    @media (max-width: 640px) {
      .release-sha {
        display: none;
      }
      .bar-chart {
        gap: 8px;
      }
      .bar {
        width: 10px;
      }
    }
  `]
})
export class AnalyticsComponent {
  expandedVersion: string | null = null;

  readonly days = [
    { date: 'Dec 16', closed: 9, opened: 6 },
    { date: 'Dec 17', closed: 14, opened: 8 },
    { date: 'Dec 18', closed: 11, opened: 10 },
    { date: 'Dec 19', closed: 18, opened: 7 },
    { date: 'Dec 20', closed: 15, opened: 9 },
    { date: 'Dec 21', closed: 6, opened: 4 },
    { date: 'Dec 22', closed: 13, opened: 5 }
  ];

  readonly releases: ReleaseEntry[] = [
    {
      version: 'v2.5.0',
      env: 'Production',
      status: 'Healthy',
      sha: 'a4f91c2',
      time: '14m ago',
      notes: 'Ships viewport clamping fixes, cleaner Observable text handling, and updated peer dependency ranges.'
    },
    {
      version: 'v2.4.2',
      env: 'Staging',
      status: 'Degraded',
      sha: '8c12e0b',
      time: 'Yesterday',
      notes: 'Elevated scroll recalculation latency on Safari 17 when stepping across lazy-loaded routes. Fix queued in FW-128.'
    },
    {
      version: 'v2.4.1',
      env: 'Production',
      status: 'Healthy',
      sha: '3d90f44',
      time: '4d ago',
      notes: 'Patch release resolving duplicate step counter labels when custom templates omit the default footer.'
    }
  ];

  barHeight(value: number): number {
    return Math.round((value / 18) * 90);
  }

  toggleRelease(version: string): void {
    this.expandedVersion = this.expandedVersion === version ? null : version;
  }
}
