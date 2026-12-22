import { Component } from '@angular/core';
import { TourConfigService } from '../tour-config.service';

interface IssueItem {
  id: string;
  title: string;
  tag: 'UI' | 'a11y' | 'Bug' | 'Release';
  done: boolean;
  updated: string;
  assignee: string;
  assigneeBg: string;
}

@Component({
  selector: 'showcase-overview',
  template: `
    <div class="view-header">
      <div>
        <div class="view-title-row">
          <h3>Issues</h3>
          <span class="view-count">{{ filteredIssues.length }}</span>
        </div>
        <p class="view-sub">Cycle 14 · Dec 15 – Dec 29</p>
      </div>

      <button
        type="button"
        class="btn-new"
        joyrideStep="newIssueBtn"
        title="Quick capture"
        [stepContent]="quickCreateTpl"
        [style.background]="config.themeColor"
        (click)="toggleCreate()"
      >
        + New issue
      </button>
    </div>

    <div class="cycle-bar">
      <div class="cycle-bar__meta">
        <strong>Cycle 14 progress</strong>
        <span>{{ completedCount }} of {{ issues.length }} completed</span>
      </div>
      <div class="cycle-track">
        <div
          class="cycle-fill"
          [style.width.%]="progressPct"
          [style.background]="config.themeColor"
        ></div>
      </div>
    </div>

    <div class="toolbar">
      <div class="search-wrap">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
        <input
          type="text"
          class="search-input"
          placeholder="Filter issues..."
          [(ngModel)]="searchQuery"
          aria-label="Filter issues"
        />
      </div>

      <div class="filter-tabs" role="tablist" aria-label="Filter by status">
        <button
          type="button"
          class="filter-tab"
          [class.filter-tab--active]="statusFilter === 'all'"
          (click)="statusFilter = 'all'"
        >All</button>
        <button
          type="button"
          class="filter-tab"
          [class.filter-tab--active]="statusFilter === 'open'"
          (click)="statusFilter = 'open'"
        >Open</button>
        <button
          type="button"
          class="filter-tab"
          [class.filter-tab--active]="statusFilter === 'done'"
          (click)="statusFilter = 'done'"
        >Done</button>
      </div>
    </div>

    <div class="quick-add" *ngIf="showCreate">
      <input
        type="text"
        class="quick-add__input"
        placeholder="Issue title (e.g. Fix focus trap in modal)"
        [(ngModel)]="newIssueTitle"
        (keydown.enter)="addIssue()"
        aria-label="New issue title"
      />
      <button
        type="button"
        class="quick-add__submit"
        [style.background]="config.themeColor"
        (click)="addIssue()"
      >Add</button>
      <button type="button" class="quick-add__cancel" (click)="showCreate = false">Cancel</button>
    </div>

    <div class="issue-table" role="list">
      <ng-container *ngFor="let issue of filteredIssues; let first = first">
        <div
          *ngIf="first; else plainIssueRow"
          class="issue-row"
          role="listitem"
          [class.issue-row--done]="issue.done"
          joyrideStep="issueRow"
          title="Real interactive targets"
          text="Highlight table rows, toolbars, or inline controls—ngx-joyride auto-scrolls and draws a clean spotlight cutout around any element."
        >
          <ng-container *ngTemplateOutlet="issueRowContent; context: { $implicit: issue }"></ng-container>
        </div>
        <ng-template #plainIssueRow>
          <div class="issue-row" role="listitem" [class.issue-row--done]="issue.done">
            <ng-container *ngTemplateOutlet="issueRowContent; context: { $implicit: issue }"></ng-container>
          </div>
        </ng-template>
      </ng-container>

      <ng-template #issueRowContent let-issue>
        <button
          type="button"
          class="status-check"
          [class.status-check--done]="issue.done"
          [style.background]="issue.done ? config.themeColor : null"
          [style.borderColor]="issue.done ? config.themeColor : null"
          [attr.aria-label]="issue.done ? 'Mark ' + issue.id + ' as open' : 'Mark ' + issue.id + ' as done'"
          (click)="toggleIssue(issue)"
        >
          <svg *ngIf="issue.done" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>

        <span class="issue-id">{{ issue.id }}</span>
        <span class="issue-title">{{ issue.title }}</span>
        <span class="issue-tag" [ngClass]="'issue-tag--' + issue.tag.toLowerCase()">{{ issue.tag }}</span>
        <span class="issue-time">{{ issue.updated }}</span>
        <span class="issue-avatar" [style.background]="issue.assigneeBg" [title]="issue.assignee">{{ issue.assignee }}</span>
      </ng-template>

      <div class="issue-empty" *ngIf="filteredIssues.length === 0">
        No matching issues. Try clearing your filter.
      </div>
    </div>

    <ng-template #quickCreateTpl>
      <div class="tip-card">
        <p class="tip-card__lead">
          Capture bugs or specs from anywhere in the workspace without losing your place.
        </p>
        <div class="tip-row">
          <span class="tip-row__label">Keyboard shortcut</span>
          <kbd class="kbd">C</kbd>
        </div>
        <div class="tip-row">
          <span class="tip-row__label">Default label</span>
          <span class="tip-pill">Web Platform</span>
        </div>
        <div class="tip-row tip-row--last">
          <span class="tip-row__label">Auto-assign</span>
          <span class="tip-muted">Current cycle owner</span>
        </div>
      </div>
    </ng-template>

    <joyrideStep
      joyrideStep="finishModal"
      title="Tour complete"
      text="Returned to Issues via Angular Router and opened a centered step without a DOM target."
      stepPosition="center"
    ></joyrideStep>
  `,
  styles: [`
    .view-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }
    .view-title-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .view-header h3 {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
      color: #0f172a;
      letter-spacing: -0.015em;
    }
    .view-count {
      font-size: 11.5px;
      font-weight: 600;
      color: #475569;
      background: #f1f5f9;
      padding: 1px 7px;
      border-radius: 999px;
    }
    .view-sub {
      margin: 2px 0 0;
      font-size: 12.5px;
      color: #64748b;
    }
    .btn-new {
      border: none;
      color: #ffffff;
      font-size: 12.5px;
      font-weight: 600;
      padding: 7px 13px;
      border-radius: 7px;
      cursor: pointer;
      white-space: nowrap;
      transition: opacity 0.15s ease;
    }
    .btn-new:hover { opacity: 0.9; }

    .cycle-bar {
      padding: 10px 14px;
      border: 1px solid #e2e8f0;
      border-radius: 9px;
      background: #f8fafc;
      margin-bottom: 14px;
    }
    .cycle-bar__meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      margin-bottom: 7px;
    }
    .cycle-bar__meta strong {
      color: #0f172a;
      font-weight: 600;
    }
    .cycle-bar__meta span {
      color: #64748b;
      font-variant-numeric: tabular-nums;
    }
    .cycle-track {
      height: 6px;
      border-radius: 999px;
      background: #e2e8f0;
      overflow: hidden;
    }
    .cycle-fill {
      height: 100%;
      border-radius: 999px;
      transition: width 0.2s ease;
    }

    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 12px;
      flex-wrap: wrap;
    }
    .search-wrap {
      flex: 1;
      min-width: 180px;
      display: flex;
      align-items: center;
      gap: 7px;
      border: 1px solid #e2e8f0;
      border-radius: 7px;
      padding: 6px 10px;
      background: #ffffff;
      color: #94a3b8;
    }
    .search-wrap:focus-within {
      border-color: #94a3b8;
    }
    .search-input {
      border: none;
      outline: none;
      width: 100%;
      font-size: 12.5px;
      color: #0f172a;
      background: transparent;
    }
    .filter-tabs {
      display: inline-flex;
      background: #f1f5f9;
      padding: 2px;
      border-radius: 7px;
      gap: 2px;
    }
    .filter-tab {
      border: none;
      background: transparent;
      color: #64748b;
      font-size: 12px;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 5px;
      cursor: pointer;
    }
    .filter-tab--active {
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
    }

    .quick-add {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
      padding: 8px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      background: #f8fafc;
    }
    .quick-add__input {
      flex: 1;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 12.5px;
      background: #ffffff;
      color: #0f172a;
      outline: none;
    }
    .quick-add__submit {
      border: none;
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 6px;
      cursor: pointer;
    }
    .quick-add__cancel {
      border: 1px solid #e2e8f0;
      background: #ffffff;
      color: #475569;
      font-size: 12px;
      font-weight: 500;
      padding: 6px 10px;
      border-radius: 6px;
      cursor: pointer;
    }

    .issue-table {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      overflow: hidden;
      background: #ffffff;
    }
    .issue-row {
      display: grid;
      grid-template-columns: 20px 64px 1fr auto auto 24px;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-bottom: 1px solid #f1f5f9;
      transition: background 0.12s ease;
    }
    .issue-row:last-child {
      border-bottom: none;
    }
    .issue-row:hover {
      background: #f8fafc;
    }
    .status-check {
      width: 17px;
      height: 17px;
      border-radius: 50%;
      border: 1.5px solid #cbd5e1;
      background: #ffffff;
      color: #ffffff;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      cursor: pointer;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    .issue-id {
      font-family: var(--font-mono);
      font-size: 11.5px;
      color: #64748b;
    }
    .issue-title {
      font-size: 13px;
      font-weight: 500;
      color: #0f172a;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .issue-row--done .issue-title {
      color: #64748b;
      text-decoration: line-through;
    }
    .issue-tag {
      font-size: 11px;
      font-weight: 600;
      padding: 2px 7px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .issue-tag--ui { background: #eef2ff; color: #4338ca; }
    .issue-tag--a11y { background: #ecfdf5; color: #047857; }
    .issue-tag--bug { background: #fef2f2; color: #b91c1c; }
    .issue-tag--release { background: #fef3c7; color: #b45309; }
    .issue-time {
      font-size: 11.5px;
      color: #94a3b8;
      white-space: nowrap;
      min-width: 58px;
      text-align: right;
    }
    .issue-avatar {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      font-size: 10px;
      font-weight: 700;
      color: #0f172a;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .issue-empty {
      padding: 24px;
      text-align: center;
      font-size: 13px;
      color: #64748b;
    }

    /* Custom template card */
    .tip-card__lead {
      margin: 0 0 10px;
      font-size: 13px;
      color: #475569;
      line-height: 1.5;
    }
    .tip-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 0;
      border-bottom: 1px solid #f1f5f9;
      font-size: 12.5px;
    }
    .tip-row--last {
      border-bottom: none;
      padding-bottom: 2px;
    }
    .tip-row__label {
      color: #64748b;
    }
    .kbd {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 600;
      color: #0f172a;
      background: #f1f5f9;
      border: 1px solid #cbd5e1;
      border-bottom-width: 2px;
      border-radius: 5px;
      padding: 1px 6px;
    }
    .tip-pill {
      font-size: 11px;
      font-weight: 600;
      color: #334155;
      background: #f1f5f9;
      padding: 2px 8px;
      border-radius: 999px;
    }
    .tip-muted {
      color: #0f172a;
      font-weight: 500;
    }

    @media (max-width: 680px) {
      .issue-row {
        grid-template-columns: 20px 58px 1fr 24px;
      }
      .issue-tag,
      .issue-time {
        display: none;
      }
    }
  `]
})
export class OverviewComponent {
  searchQuery = '';
  statusFilter: 'all' | 'open' | 'done' = 'all';
  showCreate = false;
  newIssueTitle = '';
  private nextNum = 143;

  issues: IssueItem[] = [
    {
      id: 'FW-142',
      title: 'Keep popover inside viewport on mobile Safari',
      tag: 'Bug',
      done: false,
      updated: '2h ago',
      assignee: 'NT',
      assigneeBg: '#dbeafe'
    },
    {
      id: 'FW-139',
      title: 'Focus dialog heading when step mounts',
      tag: 'a11y',
      done: false,
      updated: '5h ago',
      assignee: 'EL',
      assigneeBg: '#dcfce7'
    },
    {
      id: 'FW-136',
      title: 'Add keyboard shortcut hint to quick create',
      tag: 'UI',
      done: true,
      updated: 'Yesterday',
      assignee: 'MK',
      assigneeBg: '#fef3c7'
    },
    {
      id: 'FW-131',
      title: 'Publish changelog notes for v2.5.0',
      tag: 'Release',
      done: true,
      updated: 'Yesterday',
      assignee: 'NT',
      assigneeBg: '#dbeafe'
    },
    {
      id: 'FW-128',
      title: 'Remove redundant scroll listener on destroy',
      tag: 'Bug',
      done: false,
      updated: '2d ago',
      assignee: 'EL',
      assigneeBg: '#dcfce7'
    }
  ];

  constructor(public readonly config: TourConfigService) {}

  get completedCount(): number {
    return this.issues.filter((i) => i.done).length;
  }

  get progressPct(): number {
    return this.issues.length ? Math.round((this.completedCount / this.issues.length) * 100) : 0;
  }

  get filteredIssues(): IssueItem[] {
    const q = this.searchQuery.trim().toLowerCase();
    return this.issues.filter((issue) => {
      if (this.statusFilter === 'open' && issue.done) return false;
      if (this.statusFilter === 'done' && !issue.done) return false;
      if (!q) return true;
      return (
        issue.id.toLowerCase().includes(q) ||
        issue.title.toLowerCase().includes(q) ||
        issue.tag.toLowerCase().includes(q)
      );
    });
  }

  toggleIssue(issue: IssueItem): void {
    issue.done = !issue.done;
    issue.updated = 'Just now';
  }

  toggleCreate(): void {
    this.showCreate = !this.showCreate;
  }

  addIssue(): void {
    const title = this.newIssueTitle.trim();
    if (!title) return;
    this.issues = [
      {
        id: `FW-${this.nextNum++}`,
        title,
        tag: 'UI',
        done: false,
        updated: 'Just now',
        assignee: 'NT',
        assigneeBg: '#dbeafe'
      },
      ...this.issues
    ];
    this.newIssueTitle = '';
    this.showCreate = false;
  }
}
