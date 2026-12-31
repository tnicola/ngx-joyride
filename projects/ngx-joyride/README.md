[![npm version](https://img.shields.io/npm/v/ngx-joyride?style=flat-square)](https://www.npmjs.com/package/ngx-joyride)
[![npm downloads](https://img.shields.io/npm/dm/ngx-joyride?style=flat-square)](https://www.npmjs.com/package/ngx-joyride)
[![CircleCI](https://img.shields.io/circleci/build/github/tnicola/ngx-joyride/master?style=flat-square)](https://circleci.com/gh/tnicola/ngx-joyride/tree/master)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](https://github.com/tnicola/ngx-joyride/blob/master/LICENSE)

# Angular Joyride (`ngx-joyride`)

Pure Angular guided product tours (Angular 18+, standalone & NgModule support, zero Bootstrap/jQuery dependencies). Easily guide users through single- or multi-route apps using a single directive and service.

<p align="center">
  <a href="https://tnicola.github.io/ngx-joyride/">
    <img src="https://raw.githubusercontent.com/tnicola/ngx-joyride/master/docs/showcase-demo.png" alt="ngx-joyride interactive Fieldwork showcase demo" width="840" />
  </a>
</p>

## Live Demo

Try the [interactive showcase](https://tnicola.github.io/ngx-joyride/) — configure options live and walk through a multi-route Angular app.

## Install

```bash
npm install ngx-joyride
```

or

```bash
yarn add ngx-joyride
```

## Quick Start

### 1. Mark your HTML elements with the `joyrideStep` directive

```html
<h1 joyrideStep="firstStep" joyrideTitle="Page Title" joyrideText="Main title!">Text</h1>
<div joyrideStep="secondStep" joyrideTitle="Section Title" joyrideText="Section details!">Div content</div>
```

> **Tip:** Prefer `joyrideTitle` / `joyrideText` over `title` / `text` to avoid triggering the browser's native HTML `title` tooltip on hover. Both pairs remain supported.

### 2. Provide Joyride (Standalone or NgModule)

**Standalone (recommended, Angular 18+):**

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideJoyride } from 'ngx-joyride';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
    providers: [provideRouter([]), provideJoyride()],
});
```

Then import `JoyrideDirective` directly in any standalone component that uses `joyrideStep`.

**NgModule (backwards-compatible):**

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { JoyrideModule } from 'ngx-joyride';

@NgModule({
    declarations: [AppComponent],
    imports: [JoyrideModule.forRoot(), RouterModule.forRoot([]), BrowserModule],
    bootstrap: [AppComponent],
})
export class AppModule {}
```

### 3. Inject `JoyrideService` and start the tour

```typescript
import { Component } from '@angular/core';
import { JoyrideDirective, JoyrideService } from 'ngx-joyride';

@Component({
    selector: 'app-component',
    standalone: true,
    imports: [JoyrideDirective],
    templateUrl: './app.component.html',
})
export class AppComponent {
    constructor(private readonly joyrideService: JoyrideService) {}

    onClick() {
        this.joyrideService.startTour({
            steps: ['firstStep', 'secondStep'],
        });
    }
}
```

## API Reference

### Directive Inputs & Outputs

| `@Input` | Required | Purpose | Values / Type |
| --- | --- | --- | --- |
| `joyrideStep` | Yes | Unique step name. | `string` |
| `stepPosition` | No | Position where the step popover is drawn. | `'top'`, `'right'`, `'bottom'`, `'left'`, `'center'` |
| `joyrideTitle` | No | Step title (recommended over `title` to avoid native HTML tooltip on hover). | `string \| Observable<string>` |
| `joyrideText` | No | Step body text (alias for `text`). | `string \| Observable<string>` |
| `title` | No | Step title (kept for backwards compatibility; triggers native HTML tooltip on hover). | `string \| Observable<string>` |
| `text` | No | Step body text. | `string \| Observable<string>` |
| `stepContent` | No | Angular template with custom content. | `TemplateRef<any>` |
| `stepContentParams` | No | Data object passed to the custom template context. | `Object` |
| `prevTemplate` | No | Angular template for a custom Prev button. | `TemplateRef<any>` |
| `nextTemplate` | No | Angular template for a custom Next button. | `TemplateRef<any>` |
| `doneTemplate` | No | Angular template for a custom Done button. | `TemplateRef<any>` |
| `counterTemplate` | No | Angular template for a custom step counter. | `TemplateRef<any>` |

| `@Output` | Required | Purpose |
| --- | --- | --- |
| `next` | No | Emits when the **Next** button is clicked. |
| `prev` | No | Emits when the **Prev** button is clicked. |
| `done` | No | Emits when **Done** or **Close** is clicked and the tour finishes. |

### Options

| Name | Required | Purpose | Type | Default |
| --- | --- | --- | --- | --- |
| `steps` | Yes | Ordered list of step names. For multi-route tours, append `@route/to/page` (e.g. `['firstStep', 'image@home', 'step4@about/you']`). | `string[]` | — |
| `startWith` | No | Name of the step (including `@route` if needed) where the tour should start. | `string` | `undefined` |
| `waitingTime` | No | Delay (in ms) before showing the next/prev step. | `number` | `1` |
| `stepDefaultPosition` | No | Default step position. The `stepPosition` input on the directive overrides this value. | `string` | `'bottom'` |
| `themeColor` | No | Hex color for buttons, title, and (unless `backdropColor` is set) the backdrop scrim. | `string` | `'#3b5560'` |
| `backdropColor` | No | Hex color for the backdrop scrim, allowing bright `themeColor` accents with a neutral dark overlay (e.g. `'#0f172a'`). | `string` | falls back to `themeColor` |
| `scrollOffset` | No | Top viewport offset (in pixels) reserved when auto-scrolling targets into view — useful for sticky/fixed headers. | `number` | `0` |
| `showCounter` | No | Show the step counter in the footer. | `boolean` | `true` |
| `showPrevButton` | No | Show the **Prev** button. | `boolean` | `true` |
| `logsEnabled` | No | Enable library logs. Useful for debugging missing steps or configuration issues. | `boolean` | `false` |
| `customTexts` | No | Custom labels (`string` or `Observable<string>`) for `prev`, `next`, `done`, and `close`. | `CustomTexts` | `{ prev: 'prev', next: 'next', done: 'done' }` |

## How-Tos

- [Use Custom Content](#use-custom-content)
- [Use Custom Content With Dynamic Data](#use-custom-content-with-dynamic-data)
- [Use Custom Buttons and Counter](#use-custom-buttons-and-counter)
- [Set Options](#set-options)
- [Listen for Events](#listen-for-events)
- [Multi-Page Navigation](#multi-page-navigation)
- [Close the Tour Programmatically](#close-the-tour-programmatically)
- [Keyboard Navigation](#keyboard-navigation)
- [Customizing Styles](#customizing-styles)

### Use Custom Content

Use `stepContent` instead of `text` to render custom HTML inside the popover:

```html
<div joyrideStep="step1" [stepContent]="customContent">
    I'm the target element.
</div>
<ng-template #customContent>
    <!-- Insert custom markup here -->
</ng-template>
```

### Use Custom Content With Dynamic Data

Pass template context parameters with `stepContentParams`:

```html
<div
    joyrideStep="step1"
    [stepContent]="customContent"
    [stepContentParams]="{ name: 'John' }"
>
    I'm the target element.
</div>
<ng-template #customContent let-person="name">Hello {{ person }}</ng-template>
```

### Use Custom Buttons and Counter

#### Custom button texts

```typescript
this.joyrideService.startTour({
    steps: ['step1', 'step2'],
    customTexts: {
        next: 'Continue',
        prev: 'Back',
        done: 'Finish',
    },
});
```

#### Custom button & counter templates

> **Important:** Provide these template inputs once, on the first step of your tour.

```html
<div
    joyrideStep="step1"
    [prevTemplate]="prevButton"
    [nextTemplate]="nextButton"
    [doneTemplate]="doneButton"
    [counterTemplate]="counter"
>
    I'm the target element.
</div>
<ng-template #prevButton>
    <my-button>Go back</my-button>
</ng-template>
<ng-template #nextButton>
    <my-button>Go ahead</my-button>
</ng-template>
<ng-template #doneButton>
    <my-button>Complete</my-button>
</ng-template>
<ng-template #counter let-step="step" let-total="total">
    {{ step }} of {{ total }} steps
</ng-template>
```

The counter template exposes `step` (current step number) and `total` (total number of steps).

### Set Options

```typescript
this.joyrideService.startTour({
    steps: ['step1', 'my-step@home', 'lastStep@home'],
    showPrevButton: false,
    stepDefaultPosition: 'top',
    themeColor: '#4f46e5',
    backdropColor: '#0f172a',
    scrollOffset: 72,
});
```

### Listen for Events

**Mode 1: Directive output events**

```typescript
@Component({
    selector: 'app-component',
    template: `
        <div
            joyrideStep="joy1"
            title="Title"
            (prev)="onPrev()"
            (next)="onNext()"
        >
            Hello!
        </div>
        <div joyrideStep="joy2" title="Title 2" (done)="onDone()">Hello!</div>
    `,
})
export class AppComponent {
    constructor(private readonly joyrideService: JoyrideService) {}

    onClick() {
        this.joyrideService.startTour({ steps: ['joy1', 'joy2'] });
    }

    onNext() {
        // Handle next step
    }

    onPrev() {
        // Handle previous step
    }

    onDone() {
        // Handle tour completion
    }
}
```

**Mode 2: Subscribe to `startTour()`**

```typescript
this.joyrideService.startTour({ steps: ['joy1', 'joy2'] }).subscribe({
    next: (step) => {
        // React to the active step
    },
    error: (error) => {
        // Handle error
    },
    complete: () => {
        // Tour finished
    },
});
```

Events are especially helpful when the next target is conditionally hidden (e.g. `*ngIf="false"`), allowing you to reveal it before `ngx-joyride` queries the DOM.

### Multi-Page Navigation

Append `@route/to/page` to step names scattered across routes:

- `navbar`, located at `/`
- `user-avatar`, located at `/user/details`
- `info`, located at `/about`

```typescript
this.joyrideService.startTour({
    steps: ['navbar', 'user-avatar@user/details', 'info@about'],
});
```

> **Note:** With lazy-loaded feature modules, import `JoyrideModule.forRoot()` in `AppModule` and `JoyrideModule.forChild()` in each lazy feature module.

### Close the Tour Programmatically

```typescript
this.joyrideService.closeTour();
```

### Keyboard Navigation

While a tour step is active:

| Key | Action |
| --- | --- |
| `ArrowRight` | Advance to the next step (or close on the last step) |
| `ArrowLeft` | Go back to the previous step |
| `Escape` | Close the tour |

### Customizing Styles

Override any of these global CSS classes in your application stylesheet:

| Selector | Element |
| --- | --- |
| `.joyride-backdrop` | Backdrop overlay segments around the spotlight cutout |
| `.joyride-step__holder` | Positioned outer wrapper for the popover and arrow |
| `.joyride-step__container` | Popover card surface, padding, radius, and shadow |
| `.joyride-step__title` | Popover heading |
| `.joyride-step__body` | Popover body content |
| `.joyride-step__footer` | Footer row holding the counter and buttons |
| `.joyride-step__counter` | Step counter text (e.g. `2/6`) |
| `.joyride-button` | Default Prev / Next / Done buttons |

## License

MIT
