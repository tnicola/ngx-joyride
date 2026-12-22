import { Component } from '@angular/core';
import { TourConfigService } from '../tour-config.service';

@Component({
  selector: 'showcase-settings',
  template: `
    <div class="view-header">
      <div>
        <h3>Settings</h3>
        <p class="view-sub">Manage workspace defaults and team notifications.</p>
      </div>
    </div>

    <div class="settings-card">
      <div class="field-grid">
        <label class="field">
          <span class="field-label">Workspace name</span>
          <input type="text" class="field-input" [(ngModel)]="workspaceName" />
        </label>

        <label class="field">
          <span class="field-label">Default branch</span>
          <select class="field-input" [(ngModel)]="defaultBranch">
            <option value="main">main</option>
            <option value="master">master</option>
            <option value="develop">develop</option>
          </select>
        </label>
      </div>

      <div class="switch-list">
        <label class="switch-row">
          <span>
            <strong>Release notifications in Slack</strong>
            <small>Post a summary to #web-platform whenever a tag ships.</small>
          </span>
          <input type="checkbox" class="sw-input" [(ngModel)]="slackAlerts" />
          <span class="sw-track" [style.background]="slackAlerts ? config.themeColor : null"></span>
        </label>

        <label class="switch-row">
          <span>
            <strong>Auto-close stale issues after 30 days</strong>
            <small>Archive inactive items without cycle assignment.</small>
          </span>
          <input type="checkbox" class="sw-input" [(ngModel)]="autoCloseStale" />
          <span class="sw-track" [style.background]="autoCloseStale ? config.themeColor : null"></span>
        </label>

        <label class="switch-row switch-row--last">
          <span>
            <strong>Show onboarding tour to new teammates</strong>
            <small>Runs once on first sign-in across Issues, Activity, and Settings.</small>
          </span>
          <input type="checkbox" class="sw-input" [(ngModel)]="onboardingTour" />
          <span class="sw-track" [style.background]="onboardingTour ? config.themeColor : null"></span>
        </label>
      </div>

      <div class="settings-footer">
        <span class="saved-note" *ngIf="savedAt">Saved at {{ savedAt }}</span>
        <button
          type="button"
          class="save-btn"
          joyrideStep="settingsSave"
          title="Guide users through settings"
          text="Walk new users straight to key workspace controls across routes, then return cleanly when done."
          [style.background]="config.themeColor"
          (click)="save()"
        >
          Save changes
        </button>
      </div>
    </div>
  `,
  styles: [`
    .view-header {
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

    .settings-card {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      background: #ffffff;
      overflow: hidden;
    }
    .field-grid {
      display: grid;
      grid-template-columns: 1.6fr 1fr;
      gap: 14px;
      padding: 18px 20px;
      border-bottom: 1px solid #f1f5f9;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .field-label {
      font-size: 12px;
      font-weight: 600;
      color: #334155;
    }
    .field-input {
      border: 1px solid #cbd5e1;
      border-radius: 7px;
      padding: 7px 10px;
      font-size: 13px;
      color: #0f172a;
      background: #ffffff;
      outline: none;
    }
    .field-input:focus {
      border-color: #64748b;
    }

    .switch-list {
      padding: 4px 20px;
    }
    .switch-row {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 13px 0;
      border-bottom: 1px solid #f1f5f9;
      cursor: pointer;
    }
    .switch-row--last {
      border-bottom: none;
    }
    .switch-row strong {
      display: block;
      font-size: 13px;
      font-weight: 600;
      color: #0f172a;
    }
    .switch-row small {
      display: block;
      font-size: 12px;
      color: #64748b;
      margin-top: 1px;
    }
    .sw-input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
    }
    .sw-track {
      position: relative;
      width: 36px;
      height: 20px;
      border-radius: 999px;
      background: #cbd5e1;
      flex-shrink: 0;
      transition: background 0.15s ease;
    }
    .sw-track::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 2px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #ffffff;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
      transition: transform 0.15s ease;
    }
    .sw-input:checked + .sw-track::after {
      transform: translateX(16px);
    }

    .settings-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 12px;
      padding: 12px 20px;
      background: #f8fafc;
      border-top: 1px solid #e2e8f0;
    }
    .saved-note {
      font-size: 12px;
      font-weight: 500;
      color: #047857;
    }
    .save-btn {
      border: none;
      color: #ffffff;
      font-size: 12.5px;
      font-weight: 600;
      padding: 8px 14px;
      border-radius: 7px;
      cursor: pointer;
    }
    .save-btn:hover { opacity: 0.9; }

    @media (max-width: 640px) {
      .field-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SettingsComponent {
  workspaceName = 'Fieldwork — Web Platform';
  defaultBranch = 'main';
  slackAlerts = true;
  autoCloseStale = false;
  onboardingTour = true;
  savedAt: string | null = null;

  constructor(public readonly config: TourConfigService) {}

  save(): void {
    this.savedAt = new Date().toTimeString().slice(0, 8);
  }
}
