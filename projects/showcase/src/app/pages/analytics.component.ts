import { Component } from '@angular/core';
import { TourConfigService } from '../tour-config.service';

@Component({
  selector: 'showcase-analytics',
  template: `
    <div class="page-head">
      <div>
        <h3>Analytics</h3>
        <p>Automatically navigated here via <code>analyticsChart&#64;analytics</code>.</p>
      </div>
      <span class="pill-route">Route: /analytics</span>
    </div>

    <div
      class="chart-card"
      joyrideStep="analyticsChart"
      title="Seamless multi-route tours"
      text="ngx-joyride navigated the Angular Router to /analytics and spotlighted this chart automatically."
    >
      <div class="chart-card__header">
        <strong>Weekly Feature Discovery</strong>
        <span>Last 7 days</span>
      </div>
      <div class="bars">
        <div class="bar-col" *ngFor="let item of bars">
          <div class="bar-fill" [style.height.%]="item.pct" [style.background]="config.themeColor"></div>
          <span class="bar-label">{{ item.day }}</span>
        </div>
      </div>
    </div>

    <div class="summary-row">
      <div class="summary-tile">
        <span>New users guided</span>
        <strong>12,490</strong>
      </div>
      <div class="summary-tile">
        <span>Drop-off before step 2</span>
        <strong>-31%</strong>
      </div>
      <div class="summary-tile">
        <span>Avg. feature adoption</span>
        <strong>64.5%</strong>
      </div>
    </div>
  `,
  styles: [`
    .page-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 20px;
    }
    .page-head h3 {
      margin: 0 0 2px;
      font-size: 18px;
      font-weight: 700;
      color: #0f172a;
    }
    .page-head p {
      margin: 0;
      font-size: 13px;
      color: #64748b;
    }
    .page-head code {
      font-family: var(--font-mono);
      font-size: 12px;
      background: #f1f5f9;
      padding: 1px 5px;
      border-radius: 4px;
    }
    .pill-route {
      font-family: var(--font-mono);
      font-size: 11.5px;
      font-weight: 600;
      color: #475569;
      background: #f1f5f9;
      border: 1px solid #e2e8f0;
      padding: 4px 10px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .chart-card {
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 18px 20px;
      background: #ffffff;
      margin-bottom: 14px;
    }
    .chart-card__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
      font-size: 13.5px;
    }
    .chart-card__header span {
      font-size: 12px;
      color: #64748b;
    }
    .bars {
      height: 150px;
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 14px;
      align-items: end;
      padding-top: 10px;
    }
    .bar-col {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      gap: 6px;
    }
    .bar-fill {
      width: 100%;
      max-width: 44px;
      border-radius: 7px 7px 3px 3px;
      opacity: 0.88;
      transition: height 0.25s ease;
    }
    .bar-label {
      font-size: 12px;
      color: #64748b;
      font-weight: 500;
    }
    .summary-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }
    .summary-tile {
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      border-radius: 10px;
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .summary-tile span {
      font-size: 12px;
      color: #64748b;
    }
    .summary-tile strong {
      font-size: 18px;
      color: #0f172a;
    }
  `]
})
export class AnalyticsComponent {
  readonly bars = [
    { day: 'Mon', pct: 48 },
    { day: 'Tue', pct: 68 },
    { day: 'Wed', pct: 58 },
    { day: 'Thu', pct: 86 },
    { day: 'Fri', pct: 76 },
    { day: 'Sat', pct: 42 },
    { day: 'Sun', pct: 62 }
  ];

  constructor(public readonly config: TourConfigService) {}
}
