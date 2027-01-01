import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JoyrideDirective } from 'ngx-joyride';
import { TourConfigService } from '../tour-config.service';

type IssueCategory = 'Bug' | 'UI' | 'a11y' | 'Release';
type IssueFilter = 'all' | 'open' | 'done';

interface IssueItem {
  id: string;
  title: string;
  category: IssueCategory;
  done: boolean;
  time: string;
  assignee: string;
  description: string;
}

@Component({
  selector: 'showcase-overview',
  standalone: true,
  imports: [CommonModule, FormsModule, JoyrideDirective],
  template: `
    <div class="view-head">
      <div class="view-head__title">
        <h3>Issues</h3>
        <span class="muted">Dec 15–29</span>
      </div>

      <span
        class="step-anchor"
        joyrideStep="createIssueBtn"
        joyrideTitle="Call out actions"
        [stepContent]="quickCreateTpl"
      >
        <button type="button" class="btn btn--secondary btn--sm" (click)="openCreator()">
          Create issue
        </button>
      </span>
    </div>

    <form class="inline-creator" *ngIf="showCreate" (ngSubmit)="addIssue()">
      <input
        type="text"
        class="field-input inline-creator__title"
        name="newIssueTitle"
        placeholder="Issue title"
        [(ngModel)]="newIssueTitle"
        required
      />
      <select
        class="field-select inline-creator__category"
        name="newIssueCategory"
        aria-label="Category"
        [(ngModel)]="newIssueCategory"
      >
        <option value="Bug">Bug</option>
        <option value="UI">UI</option>
        <option value="a11y">a11y</option>
        <option value="Release">Release</option>
      </select>
      <div class="inline-creator__actions">
        <button type="submit" class="btn btn--secondary btn--sm">Add issue</button>
        <button type="button" class="btn btn--ghost btn--sm" (click)="cancelCreator()">Cancel</button>
      </div>
    </form>

    <div class="filter-bar">
      <input
        type="search"
        class="field-input filter-bar__search"
        placeholder="Filter issues"
        aria-label="Filter issues"
        [ngModel]="searchQuery"
        (ngModelChange)="onSearchChange($event)"
      />
      <div class="segmented" role="group" aria-label="Issue status filter">
        <button
          type="button"
          class="segmented__item"
          [class.is-active]="statusFilter === 'all'"
          [attr.aria-pressed]="statusFilter === 'all'"
          (click)="setFilter('all')"
        >
          All
        </button>
        <button
          type="button"
          class="segmented__item"
          [class.is-active]="statusFilter === 'open'"
          [attr.aria-pressed]="statusFilter === 'open'"
          (click)="setFilter('open')"
        >
          Open
        </button>
        <button
          type="button"
          class="segmented__item"
          [class.is-active]="statusFilter === 'done'"
          [attr.aria-pressed]="statusFilter === 'done'"
          (click)="setFilter('done')"
        >
          Done
        </button>
      </div>
      <span class="filter-bar__summary muted">{{ completedCount }} of {{ issues.length }} done</span>
    </div>

    <div class="list-table" role="list">
      <ng-container *ngFor="let issue of visibleIssues; let first = first">
        <div
          *ngIf="first; else plainItem"
          class="list-item"
          role="listitem"
          joyrideStep="issueRow"
          joyrideTitle="Highlight interactive rows"
          joyrideText="Anchor steps to table rows, toolbars, or inline controls with automatic scrolling and spotlight framing."
        >
          <ng-container *ngTemplateOutlet="issueItemTpl; context: { $implicit: issue }"></ng-container>
        </div>
        <ng-template #plainItem>
          <div class="list-item" role="listitem">
            <ng-container *ngTemplateOutlet="issueItemTpl; context: { $implicit: issue }"></ng-container>
          </div>
        </ng-template>
      </ng-container>

      <ng-template #issueItemTpl let-issue>
        <div
          class="list-row"
          role="button"
          tabindex="0"
          [attr.aria-expanded]="expandedIssueId === issue.id"
          (click)="toggleExpand(issue.id)"
          (keydown.enter)="toggleExpand(issue.id)"
          (keydown.space)="$event.preventDefault(); toggleExpand(issue.id)"
        >
          <button
            type="button"
            class="list-row__check"
            [class.is-done]="issue.done"
            [attr.aria-label]="issue.done ? 'Reopen ' + issue.id : 'Mark ' + issue.id + ' done'"
            (click)="toggleIssue($event, issue)"
          >
            {{ issue.done ? '✓' : '' }}
          </button>

          <span class="list-row__id">{{ issue.id }}</span>
          <span class="list-row__title" [class.is-done]="issue.done">{{ issue.title }}</span>

          <span *ngIf="issue.category === 'Bug'; else plainLabel" class="badge badge--bug">Bug</span>
          <ng-template #plainLabel>
            <span class="list-row__label">{{ issue.category }}</span>
          </ng-template>

          <span class="list-row__time">{{ issue.time }}</span>
          <span class="list-row__chevron" aria-hidden="true">{{ expandedIssueId === issue.id ? '⌄' : '›' }}</span>
        </div>

        <div class="list-detail" *ngIf="expandedIssueId === issue.id">
          <p class="list-detail__desc">{{ issue.description }}</p>
          <div class="list-detail__meta">
            <span>Assignee: {{ issue.assignee }}</span>
            <button type="button" class="btn btn--secondary btn--sm" (click)="toggleIssue($event, issue)">
              {{ issue.done ? 'Reopen issue' : 'Mark done' }}
            </button>
          </div>
        </div>
      </ng-template>

      <div class="list-empty" *ngIf="filteredIssues.length === 0">
        No issues match your filter.
      </div>
    </div>

    <div class="list-footer" *ngIf="filteredIssues.length > initialCap">
      <button type="button" class="btn btn--ghost btn--sm" (click)="showAll = !showAll">
        {{ showAll ? 'Show fewer' : 'Show ' + (filteredIssues.length - initialCap) + ' more' }}
      </button>
    </div>

    <ng-template #quickCreateTpl>
      <div class="custom-tip">
        <span class="custom-tip__meta">Rendered via ng-template</span>
        <p>Pass any <code>ng-template</code> to render rich content, shortcuts, or feedback actions inside a step.</p>
        <div class="custom-tip__row">
          <span class="muted">Shortcut</span>
          <kbd class="kbd">C</kbd>
        </div>
        <div class="custom-tip__row">
          <span class="muted">Team</span>
          <span>Web Platform</span>
        </div>
      </div>
    </ng-template>

    <joyrideStep
      joyrideStep="finishModal"
      joyrideTitle="Tour complete"
      joyrideText="You walked through three Angular Router views with one configuration call. Open View code above to copy the TypeScript snippet."
      stepPosition="center"
    ></joyrideStep>
  `,
  styles: [`
    .inline-creator {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 12px 0;
      margin-bottom: 14px;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .inline-creator__title {
      flex: 1 1 220px;
    }
    .inline-creator__category {
      width: 110px;
    }
    .inline-creator__actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      margin-bottom: 12px;
    }
    .filter-bar__search {
      flex: 1 1 180px;
      max-width: 280px;
    }
    .filter-bar__summary {
      margin-left: auto;
      font-size: 12.5px;
    }
    .custom-tip__meta {
      display: inline-block;
      font-size: 12px;
      color: var(--text-muted);
      margin-bottom: 6px;
    }
    .custom-tip p {
      margin-bottom: 10px;
    }
    .custom-tip__row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 6px 0;
      border-top: 1px solid var(--border-subtle);
      font-size: 12.5px;
    }
    .kbd {
      font-family: var(--font-mono);
      font-size: 11px;
      padding: 1px 6px;
      border: 1px solid var(--border-strong);
      border-radius: 4px;
      background: var(--bg-subtle);
      color: var(--text-primary);
    }
  `]
})
export class OverviewComponent implements OnInit {
  readonly initialCap = 4;

  searchQuery = '';
  statusFilter: IssueFilter = 'all';
  showCreate = false;
  showAll = false;
  expandedIssueId: string | null = null;
  newIssueTitle = '';
  newIssueCategory: IssueCategory = 'Bug';
  private nextNum = 143;

  issues: IssueItem[] = [
    {
      id: 'FW-142',
      title: 'Keep popover inside viewport on mobile Safari',
      category: 'Bug',
      done: false,
      time: '2h ago',
      assignee: 'Nicola T.',
      description: 'Bottom-anchored popovers clip past the visual viewport when the iOS Safari toolbar collapses during auto-scroll.'
    },
    {
      id: 'FW-139',
      title: 'Focus dialog heading when step mounts',
      category: 'a11y',
      done: false,
      time: '5h ago',
      assignee: 'Elena L.',
      description: 'Move keyboard focus to the active step heading so screen reader users hear the title immediately after navigation.'
    },
    {
      id: 'FW-136',
      title: 'Add keyboard shortcut hint to quick create',
      category: 'UI',
      done: true,
      time: 'Yesterday',
      assignee: 'Marco K.',
      description: 'Expose a subtle tooltip on the Create issue trigger documenting the C shortcut for keyboard-first workflows.'
    },
    {
      id: 'FW-131',
      title: 'Publish changelog notes for v2.5.0',
      category: 'Release',
      done: true,
      time: 'Yesterday',
      assignee: 'Nicola T.',
      description: 'Summarize Angular 18 compatibility updates, custom counter template fixes, and bundle size reductions.'
    },
    {
      id: 'FW-128',
      title: 'Remove redundant scroll listener on destroy',
      category: 'Bug',
      done: false,
      time: '2d ago',
      assignee: 'Elena L.',
      description: 'Closing a tour mid-route leaves one window scroll subscription active until the next route transition completes.'
    },
    {
      id: 'FW-124',
      title: 'Preserve route query params when stepping back',
      category: 'UI',
      done: false,
      time: '3d ago',
      assignee: 'Marco K.',
      description: 'Keep filter and tab query parameters intact when Joyride navigates back to an earlier route during a multi-page tour.'
    },
    {
      id: 'FW-119',
      title: 'Support RTL placement for left and right steps',
      category: 'a11y',
      done: false,
      time: '4d ago',
      assignee: 'Nicola T.',
      description: 'Mirror horizontal offset calculations automatically when document direction is set to right-to-left.'
    },
    {
      id: 'FW-115',
      title: 'Document Observable step titles with ngx-translate',
      category: 'Release',
      done: false,
      time: '5d ago',
      assignee: 'Elena L.',
      description: 'Add a short recipe showing how to stream translated titles and button copy into startTour options.'
    }
  ];

  constructor(
    public readonly config: TourConfigService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.syncOpenCount();
    this.route.queryParamMap.subscribe((params) => {
      const f = params.get('filter');
      this.statusFilter = f === 'open' || f === 'done' ? f : 'all';
      this.searchQuery = params.get('q') || '';
    });
  }

  private syncOpenCount(): void {
    this.config.openIssueCount = this.issues.filter((i) => !i.done).length;
  }

  get completedCount(): number {
    return this.issues.filter((i) => i.done).length;
  }

  get filteredIssues(): IssueItem[] {
    const q = this.searchQuery.trim().toLowerCase();
    return this.issues.filter((issue) => {
      if (this.statusFilter === 'open' && issue.done) return false;
      if (this.statusFilter === 'done' && !issue.done) return false;
      if (!q) return true;
      return `${issue.id} ${issue.title} ${issue.category}`.toLowerCase().includes(q);
    });
  }

  get visibleIssues(): IssueItem[] {
    return this.showAll ? this.filteredIssues : this.filteredIssues.slice(0, this.initialCap);
  }

  setFilter(filter: IssueFilter): void {
    this.statusFilter = filter;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { filter: filter === 'all' ? null : filter },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  onSearchChange(value: string): void {
    this.searchQuery = value;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: value.trim() || null },
      queryParamsHandling: 'merge',
      replaceUrl: true
    });
  }

  toggleExpand(id: string): void {
    this.expandedIssueId = this.expandedIssueId === id ? null : id;
  }

  toggleIssue(event: Event, issue: IssueItem): void {
    event.stopPropagation();
    issue.done = !issue.done;
    this.syncOpenCount();
  }

  openCreator(): void {
    this.showCreate = true;
  }

  cancelCreator(): void {
    this.showCreate = false;
    this.newIssueTitle = '';
  }

  addIssue(): void {
    const title = this.newIssueTitle.trim();
    if (!title) return;
    this.issues = [
      {
        id: `FW-${this.nextNum++}`,
        title,
        category: this.newIssueCategory,
        done: false,
        time: 'Just now',
        assignee: 'Nicola T.',
        description: 'Created from the live Fieldwork demo app.'
      },
      ...this.issues
    ];
    this.newIssueTitle = '';
    this.showCreate = false;
    this.syncOpenCount();
  }
}
