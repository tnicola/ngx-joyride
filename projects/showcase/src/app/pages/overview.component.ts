import { Component } from '@angular/core';
import { TourConfigService } from '../tour-config.service';

@Component({
  selector: 'showcase-overview',
  template: `
    <div class="page-head">
      <div>
        <h3>Overview</h3>
        <p>Live product metrics and onboarding highlights.</p>
      </div>
      <span class="pill-live">Updated just now</span>
    </div>

    <div class="kpi-grid">
      <div
        class="kpi-card"
        joyrideStep="kpiRevenue"
        title="Spotlighting real UI cards"
        text="Attach joyrideStep to any component or element. Auto-scroll and backdrop cutouts adapt cleanly to its size."
      >
        <div class="kpi-label">Monthly Active Tours</div>
        <div class="kpi-value">142,840</div>
        <div class="kpi-delta kpi-delta--up">+18.4% vs last month</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Tour Completion Rate</div>
        <div class="kpi-value">76.2%</div>
        <div class="kpi-delta kpi-delta--up">+6.1% after onboarding</div>
      </div>

      <div class="kpi-card">
        <div class="kpi-label">Median Step Time</div>
        <div class="kpi-value">4.8s</div>
        <div class="kpi-delta">Across 5 guided steps</div>
      </div>
    </div>

    <div
      class="callout-card"
      joyrideStep="customCard"
      title="Custom Angular template"
      [stepContent]="customStepTpl"
    >
      <div>
        <div class="callout-badge" [style.color]="config.themeColor" [style.background]="config.themeColor + '14'">
          Rich step content
        </div>
        <h4>Drop any Angular component inside a tour popover</h4>
        <p>Use <code>[stepContent]</code> to render checklists, imagery, badges, or interactive controls directly inside the step body.</p>
      </div>
      <button type="button" class="mini-btn" (click)="config.startCustomTemplateDemo()">Preview step</button>
    </div>

    <ng-template #customStepTpl>
      <div class="custom-tpl">
        <div class="custom-tpl__badge" [style.background]="config.themeColor">ng-template powered</div>
        <p class="custom-tpl__text">
          You aren't limited to plain text—render full Angular markup, bindings, and styles inside any step:
        </p>
        <ul class="custom-tpl__list">
          <li>Dynamic signals, pipes &amp; translations</li>
          <li>Interactive links, forms, or media</li>
          <li>Scoped component styling</li>
        </ul>
      </div>
    </ng-template>

    <joyrideStep
      joyrideStep="finishModal"
      title="You're all set!"
      text="That was a centered targetless step after returning to /overview via Angular Router. Copy the snippet above to try it in your app."
      stepPosition="center"
    ></joyrideStep>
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
    .pill-live {
      font-size: 11.5px;
      font-weight: 600;
      color: #047857;
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      padding: 4px 10px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-bottom: 16px;
    }
    .kpi-card {
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 16px;
      background: #ffffff;
    }
    .kpi-label {
      font-size: 12px;
      font-weight: 600;
      color: #64748b;
      margin-bottom: 6px;
    }
    .kpi-value {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: #0f172a;
      margin-bottom: 4px;
    }
    .kpi-delta {
      font-size: 12px;
      color: #64748b;
    }
    .kpi-delta--up {
      color: #059669;
      font-weight: 600;
    }
    .callout-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      border-radius: 12px;
      padding: 18px 20px;
    }
    .callout-badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      padding: 3px 9px;
      border-radius: 999px;
      margin-bottom: 8px;
    }
    .callout-card h4 {
      margin: 0 0 4px;
      font-size: 14.5px;
      font-weight: 700;
      color: #0f172a;
    }
    .callout-card p {
      margin: 0;
      font-size: 13px;
      color: #475569;
    }
    .callout-card code {
      font-family: var(--font-mono);
      font-size: 12px;
      background: #e2e8f0;
      padding: 1px 5px;
      border-radius: 4px;
    }
    .mini-btn {
      flex-shrink: 0;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      color: #0f172a;
      font-size: 12.5px;
      font-weight: 600;
      padding: 8px 13px;
      border-radius: 8px;
      cursor: pointer;
    }
    .mini-btn:hover {
      background: #f1f5f9;
    }
    .custom-tpl__badge {
      display: inline-block;
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 6px;
      margin-bottom: 8px;
    }
    .custom-tpl__text {
      margin: 0 0 8px;
      font-size: 13px;
      color: #334155;
    }
    .custom-tpl__list {
      margin: 0;
      padding-left: 18px;
      font-size: 13px;
      color: #0f172a;
      line-height: 1.6;
    }
    @media (max-width: 720px) {
      .kpi-grid { grid-template-columns: 1fr; }
      .callout-card { flex-direction: column; align-items: flex-start; }
    }
  `]
})
export class OverviewComponent {
  constructor(public readonly config: TourConfigService) {}
}
