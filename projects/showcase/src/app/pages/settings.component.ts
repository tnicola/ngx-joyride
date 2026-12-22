import { Component } from '@angular/core';
import { TourConfigService } from '../tour-config.service';

@Component({
  selector: 'showcase-settings',
  template: `
    <div class="page-head">
      <div>
        <h3>Settings</h3>
        <p>Workspace onboarding preferences inside <code>/settings</code>.</p>
      </div>
      <span class="pill-route">Route: /settings</span>
    </div>

    <div class="settings-card">
      <div class="setting-row">
        <div>
          <strong>Auto-start for new members</strong>
          <p>Launch the welcome tour once when a teammate signs in for the first time.</p>
        </div>
        <span class="status-chip status-chip--on">Enabled</span>
      </div>

      <div class="setting-row">
        <div>
          <strong>Respect reduced motion</strong>
          <p>Skip animated scrolling for users with motion preferences enabled.</p>
        </div>
        <span class="status-chip status-chip--on">Enabled</span>
      </div>

      <div class="setting-row setting-row--last">
        <div>
          <strong>Remember progress across sessions</strong>
          <p>Store completed step IDs in workspace preferences.</p>
        </div>
        <span class="status-chip">Optional</span>
      </div>

      <div class="settings-actions">
        <button
          type="button"
          class="save-btn"
          joyrideStep="settingsSave"
          title="Save onboarding rules"
          text="Next, we'll jump back to /overview and show a centered targetless step."
          [style.background]="config.themeColor"
          (click)="saved = true"
        >
          {{ saved ? 'Preferences Saved ✓' : 'Save Preferences' }}
        </button>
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
    .settings-card {
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      background: #ffffff;
      overflow: hidden;
    }
    .setting-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 16px 20px;
      border-bottom: 1px solid #f1f5f9;
    }
    .setting-row--last {
      border-bottom: 1px solid #e2e8f0;
    }
    .setting-row strong {
      display: block;
      font-size: 14px;
      color: #0f172a;
      margin-bottom: 2px;
    }
    .setting-row p {
      margin: 0;
      font-size: 12.5px;
      color: #64748b;
    }
    .status-chip {
      font-size: 11.5px;
      font-weight: 600;
      color: #475569;
      background: #f1f5f9;
      padding: 4px 10px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .status-chip--on {
      color: #047857;
      background: #ecfdf5;
    }
    .settings-actions {
      padding: 14px 20px;
      background: #f8fafc;
      display: flex;
      justify-content: flex-end;
    }
    .save-btn {
      border: none;
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      padding: 9px 16px;
      border-radius: 8px;
      cursor: pointer;
    }
    .save-btn:hover {
      opacity: 0.92;
    }
  `]
})
export class SettingsComponent {
  saved = false;

  constructor(public readonly config: TourConfigService) {}
}
