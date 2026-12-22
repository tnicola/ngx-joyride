import { Component } from '@angular/core';
import { TourConfigService } from '../tour-config.service';

@Component({
  selector: 'showcase-analytics',
  template: `
    <div class="view-header">
      <div>
        <h3>Activity</h3>
        <p class="view-sub">Cycle 14 · Web Platform</p>
      </div>
      <span class="range-pill">7 days</span>
    </div>

    <div
      class="chart-card"
      joyrideStep="velocityChart"
      title="Multi-route navigation"
      text="ngx-joyride switched the Angular Router to /analytics and spotlighted this velocity view automatically."
    >
      <div class="chart-head">
        <strong>Cycle Velocity</strong>
        <div class="legend">
          <span class="legend-item">
            <span class="legend-swatch" [style.background]="config.themeColor"></span>
            Closed
          </span>
          <span class="legend-item">
            <span class="legend-swatch legend-swatch--muted"></span>
            Opened
          </span>
        </div>
      </div>

      <div class="chart-area">
        <div class="grid-lines" aria-hidden="true">
          <div class="grid-line"><span>20</span></div>
          <div class="grid-line"><span>10</span></div>
          <div class="grid-line"><span>0</span></div>
        </div>

        <div class="bars">
          <div class="bar-group" *ngFor="let day of days">
            <div class="bar-pair">
              <div class="bar-col">
                <span class="bar-val">{{ day.closed }}</span>
                <div
                  class="bar bar--closed"
                  [style.height.%]="day.closed * 5"
                  [style.background]="config.themeColor"
                ></div>
              </div>
              <div class="bar-col">
                <span class="bar-val">{{ day.opened }}</span>
                <div class="bar bar--opened" [style.height.%]="day.opened * 5"></div>
              </div>
            </div>
            <span class="bar-label">{{ day.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="releases-card">
      <div class="releases-head">Recent Releases</div>
      <div class="release-row" *ngFor="let rel of releases">
        <span class="rel-tag">{{ rel.version }}</span>
        <span class="rel-env" [class.rel-env--prod]="rel.env === 'Production'">{{ rel.env }}</span>
        <span class="rel-status">
          <span class="rel-dot"></span>
          {{ rel.status }}
        </span>
        <span class="rel-sha">{{ rel.commit }}</span>
        <span class="rel-time">{{ rel.when }}</span>
      </div>
    </div>
  `,
  styles: [`
    .view-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }
    .view-header h3 {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.015em;
    }
    .view-sub {
      margin: 2px 0 0;
      font-size: 12.5px;
      color: #64748b;
    }
    .range-pill {
      font-size: 12px;
      font-weight: 600;
      color: #475569;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 7px;
      padding: 4px 10px;
    }

    .chart-card {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 16px 18px 14px;
      background: #ffffff;
      margin-bottom: 14px;
    }
    .chart-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
      font-size: 13px;
    }
    .legend {
      display: inline-flex;
      gap: 14px;
      font-size: 12px;
      color: #64748b;
    }
    .legend-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .legend-swatch {
      width: 9px;
      height: 9px;
      border-radius: 3px;
    }
    .legend-swatch--muted {
      background: #cbd5e1;
    }

    .chart-area {
      position: relative;
      padding-left: 26px;
    }
    .grid-lines {
      position: absolute;
      inset: 16px 0 22px 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      pointer-events: none;
    }
    .grid-line {
      border-top: 1px dashed #e2e8f0;
      position: relative;
    }
    .grid-line span {
      position: absolute;
      left: 0;
      top: -8px;
      font-family: var(--font-mono);
      font-size: 10px;
      color: #94a3b8;
    }

    .bars {
      position: relative;
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 10px;
      height: 156px;
    }
    .bar-group {
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      height: 100%;
    }
    .bar-pair {
      flex: 1;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 4px;
      padding-top: 16px;
    }
    .bar-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      height: 100%;
      width: 14px;
    }
    .bar-val {
      font-family: var(--font-mono);
      font-size: 9.5px;
      color: #94a3b8;
      margin-bottom: 2px;
      line-height: 1;
    }
    .bar {
      width: 100%;
      border-radius: 4px 4px 2px 2px;
      min-height: 4px;
      transition: height 0.25s ease;
    }
    .bar--closed { opacity: 0.9; }
    .bar--opened { background: #cbd5e1; }
    .bar-label {
      margin-top: 6px;
      text-align: center;
      font-size: 11px;
      color: #64748b;
      white-space: nowrap;
    }

    .releases-card {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      background: #ffffff;
      overflow: hidden;
    }
    .releases-head {
      padding: 10px 14px;
      font-size: 12px;
      font-weight: 700;
      color: #475569;
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
    }
    .release-row {
      display: grid;
      grid-template-columns: 76px 96px 1fr 80px 80px;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-bottom: 1px solid #f1f5f9;
      font-size: 12.5px;
    }
    .release-row:last-child { border-bottom: none; }
    .rel-tag {
      font-family: var(--font-mono);
      font-weight: 600;
      font-size: 12px;
      color: #0f172a;
    }
    .rel-env {
      font-size: 11px;
      font-weight: 600;
      color: #475569;
      background: #f1f5f9;
      padding: 2px 8px;
      border-radius: 999px;
      width: fit-content;
    }
    .rel-env--prod {
      background: #eef2ff;
      color: #4338ca;
    }
    .rel-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: #047857;
      font-weight: 500;
      font-size: 12px;
    }
    .rel-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #10b981;
    }
    .rel-sha {
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: #64748b;
    }
    .rel-time {
      font-size: 11.5px;
      color: #94a3b8;
      text-align: right;
      white-space: nowrap;
    }

    @media (max-width: 680px) {
      .release-row {
        grid-template-columns: 70px 1fr auto;
      }
      .rel-env,
      .rel-sha {
        display: none;
      }
    }
  `]
})
export class AnalyticsComponent {
  readonly days = [
    { label: 'Dec 16', closed: 9, opened: 6 },
    { label: 'Dec 17', closed: 14, opened: 8 },
    { label: 'Dec 18', closed: 11, opened: 10 },
    { label: 'Dec 19', closed: 18, opened: 7 },
    { label: 'Dec 20', closed: 15, opened: 9 },
    { label: 'Dec 21', closed: 6, opened: 4 },
    { label: 'Dec 22', closed: 13, opened: 5 }
  ];

  readonly releases = [
    { version: 'v2.5.0', env: 'Production', status: 'Healthy', commit: 'a4f91c2', when: '14m ago' },
    { version: 'v2.4.2', env: 'Staging', status: 'Healthy', commit: '8c12e0b', when: 'Yesterday' },
    { version: 'v2.4.1', env: 'Production', status: 'Healthy', commit: '3d90f44', when: '4d ago' }
  ];

  constructor(public readonly config: TourConfigService) {}
}
