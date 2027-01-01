import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JoyrideDirective } from 'ngx-joyride';

@Component({
  selector: 'showcase-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, JoyrideDirective],
  template: `
    <div class="view-head">
      <div class="view-head__title">
        <h3>Settings</h3>
      </div>
    </div>

    <form class="settings-form" (ngSubmit)="save()">
      <div class="settings-fields">
        <label class="field-group">
          <span class="field-label">Workspace name</span>
          <input type="text" class="field-input" name="workspaceName" [(ngModel)]="workspaceName" />
        </label>

        <label class="field-group">
          <span class="field-label">Default branch</span>
          <select class="field-select" name="defaultBranch" [(ngModel)]="defaultBranch">
            <option value="main">main</option>
            <option value="master">master</option>
            <option value="develop">develop</option>
          </select>
        </label>
      </div>

      <hr class="hairline" />

      <div class="settings-toggles">
        <div class="toggle-with-tip">
          <label class="toggle">
            <input type="checkbox" name="slackAlerts" [(ngModel)]="slackAlerts" />
            <span class="toggle__track" aria-hidden="true"></span>
            <span>Release notifications in Slack</span>
          </label>
          <span class="tooltip-wrap">
            <button type="button" class="tip-trigger" aria-label="About Slack notifications" aria-describedby="slackTip">?</button>
            <span class="tooltip" role="tooltip" id="slackTip">Posts a summary to #web-platform whenever a tag ships</span>
          </span>
        </div>

        <div class="toggle-with-tip">
          <label class="toggle">
            <input type="checkbox" name="autoCloseStale" [(ngModel)]="autoCloseStale" />
            <span class="toggle__track" aria-hidden="true"></span>
            <span>Auto-close stale issues after 30 days</span>
          </label>
          <span class="tooltip-wrap">
            <button type="button" class="tip-trigger" aria-label="About stale issue archival" aria-describedby="staleTip">?</button>
            <span class="tooltip" role="tooltip" id="staleTip">Archives inactive items without cycle assignment</span>
          </span>
        </div>

        <div class="toggle-with-tip">
          <label class="toggle">
            <input type="checkbox" name="onboardingTour" [(ngModel)]="onboardingTour" />
            <span class="toggle__track" aria-hidden="true"></span>
            <span>Onboarding tour for new teammates</span>
          </label>
          <span class="tooltip-wrap">
            <button type="button" class="tip-trigger" aria-label="About onboarding tour" aria-describedby="onboardTip">?</button>
            <span class="tooltip" role="tooltip" id="onboardTip">Runs once on first sign-in across Issues, Activity, and Settings</span>
          </span>
        </div>
      </div>

      <div class="settings-actions">
        <span
          class="step-anchor"
          joyrideStep="settingsSave"
          joyrideTitle="Guide form workflows"
          joyrideText="Walk through workspace configuration across tabs and point users to the save action when ready."
        >
          <button type="submit" class="btn btn--secondary btn--sm">Save settings</button>
        </span>
        <span class="saved-status muted" role="status" aria-live="polite">{{ savedMessage }}</span>
      </div>
    </form>
  `,
  styles: [`
    .settings-form {
      max-width: 560px;
    }
    .settings-fields {
      display: grid;
      grid-template-columns: 1fr 180px;
      gap: 16px;
    }
    .settings-toggles {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
    }
    .settings-actions {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 24px;
    }
    .saved-status {
      font-size: 13px;
    }
    @media (max-width: 860px) {
      .settings-fields {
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
  savedMessage = '';

  save(): void {
    this.savedMessage = 'Saved';
    setTimeout(() => {
      if (this.savedMessage === 'Saved') {
        this.savedMessage = '';
      }
    }, 2200);
  }
}
