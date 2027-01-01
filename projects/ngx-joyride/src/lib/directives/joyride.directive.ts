import {
    Directive,
    ElementRef,
    AfterViewInit,
    Input,
    ViewContainerRef,
    TemplateRef,
    Output,
    EventEmitter,
    Inject,
    Optional,
    PLATFORM_ID,
    OnChanges,
    SimpleChanges,
    OnDestroy
} from '@angular/core';
import { JoyrideStep } from '../models/joyride-step.class';
import { JoyrideStepsContainerService } from '../services/joyride-steps-container.service';
import { JoyrideError } from '../models/joyride-error.class';
import { Router } from '@angular/router';
import { DomRefService } from '../services/dom.service';
import { isPlatformBrowser } from '@angular/common';
import { TemplatesService } from '../services/templates.service';
import { Observable, Subscription } from 'rxjs';

export const NO_POSITION = 'NO_POSITION';

@Directive({
    selector: 'joyrideStep, [joyrideStep]',
    standalone: true
})
export class JoyrideDirective implements AfterViewInit, OnChanges, OnDestroy {
    @Input('joyrideStep')
    name: string;

    @Input()
    nextStep?: string;

    @Input()
    title?: string | Observable<string>;

    @Input()
    joyrideTitle?: string | Observable<string>;

    @Input()
    text?: string | Observable<string>;

    @Input()
    joyrideText?: string | Observable<string>;

    @Input()
    stepPosition?: string = NO_POSITION;

    @Input()
    stepContent?: TemplateRef<any>;

    @Input()
    stepContentParams?: Object;

    @Input()
    prevTemplate?: TemplateRef<any>;

    @Input()
    nextTemplate?: TemplateRef<any>;

    @Input()
    doneTemplate?: TemplateRef<any>;

    @Input()
    counterTemplate?: TemplateRef<any>;

    @Output()
    prev: EventEmitter<any> = new EventEmitter<any>();

    @Output()
    next: EventEmitter<any> = new EventEmitter<any>();

    @Output()
    done: EventEmitter<any> = new EventEmitter<any>();

    private windowRef: Window;
    private step: JoyrideStep;
    private subscriptions: Subscription[] = [];
    private titleSubscription?: Subscription;
    private textSubscription?: Subscription;
    private viewInitialized = false;

    constructor(
        private readonly joyrideStepsContainer: JoyrideStepsContainerService,
        private viewContainerRef: ViewContainerRef,
        private readonly domService: DomRefService,
        @Optional() private readonly router: Router | null,
        private readonly templateService: TemplatesService,
        @Inject(PLATFORM_ID) private platformId: Object
    ) {
        this.windowRef = this.domService.getNativeWindow();
        this.step = new JoyrideStep();
    }

    ngAfterViewInit() {
        if (!isPlatformBrowser(this.platformId)) return;
        if (this.prevTemplate) this.templateService.setPrevButton(this.prevTemplate);
        if (this.nextTemplate) this.templateService.setNextButton(this.nextTemplate);
        if (this.doneTemplate) this.templateService.setDoneButton(this.doneTemplate);
        if (this.counterTemplate) this.templateService.setCounter(this.counterTemplate);
        this.step.position = this.stepPosition;
        this.step.targetViewContainer = this.viewContainerRef;
        this.setAsyncFields(this.step);
        this.step.stepContent = this.stepContent;
        this.step.stepContentParams = this.stepContentParams;
        this.step.nextClicked = this.next;
        this.step.prevCliked = this.prev;
        this.step.tourDone = this.done;
        if (!this.name) throw new JoyrideError("All the steps should have the 'joyrideStep' property set with a custom name.");
        this.step.name = this.name;
        const url = this.router?.url || '';
        this.step.route = url.substr(0, 1) === '/' ? url.substr(1) : url;
        this.step.transformCssStyle = this.windowRef.getComputedStyle(this.viewContainerRef.element.nativeElement).transform;
        this.step.isElementOrAncestorFixed =
            this.isElementFixed(this.viewContainerRef.element) ||
            this.isAncestorsFixed(this.viewContainerRef.element.nativeElement.parentElement);

        this.viewInitialized = true;
        this.joyrideStepsContainer.addStep(this.step);
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['title'] || changes['joyrideTitle'] || changes['text'] || changes['joyrideText']) {
            this.setAsyncFields(this.step);
        }
        if (changes['stepContent']) {
            this.step.stepContent = this.stepContent;
        }
        if (changes['stepContentParams']) {
            this.step.stepContentParams = this.stepContentParams;
        }
        if (changes['stepPosition']) {
            this.step.position = this.stepPosition;
        }
        if (this.viewInitialized && changes['name'] && !changes['name'].firstChange) {
            this.joyrideStepsContainer.removeStep(this.step);
            this.step.name = this.name;
            if (this.name) {
                this.joyrideStepsContainer.addStep(this.step);
            }
        }
    }

    private isElementFixed(element: ElementRef) {
        return this.windowRef.getComputedStyle(element.nativeElement).position === 'fixed';
    }

    private setAsyncFields(step: JoyrideStep) {
        if (this.titleSubscription) {
            this.titleSubscription.unsubscribe();
            this.titleSubscription = undefined;
        }
        if (this.textSubscription) {
            this.textSubscription.unsubscribe();
            this.textSubscription = undefined;
        }

        const effectiveTitle = this.joyrideTitle !== undefined ? this.joyrideTitle : this.title;
        if (effectiveTitle instanceof Observable) {
            this.titleSubscription = effectiveTitle.subscribe(title => {
                step.title.next(title);
            });
        } else {
            step.title.next(effectiveTitle);
        }

        const effectiveText = this.joyrideText !== undefined ? this.joyrideText : this.text;
        if (effectiveText instanceof Observable) {
            this.textSubscription = effectiveText.subscribe(text => {
                step.text.next(text);
            });
        } else {
            step.text.next(effectiveText);
        }
    }

    private isAncestorsFixed(nativeElement: any): boolean {
        if (!nativeElement || !nativeElement.parentElement) return false;
        let isElementFixed = this.windowRef.getComputedStyle(nativeElement.parentElement).position === 'fixed';
        if (nativeElement.nodeName === 'BODY') {
            return isElementFixed;
        }
        if (isElementFixed) return true;
        else return this.isAncestorsFixed(nativeElement.parentElement);
    }

    ngOnDestroy(): void {
        if (this.viewInitialized) {
            this.joyrideStepsContainer.removeStep(this.step);
        }
        if (this.titleSubscription) {
            this.titleSubscription.unsubscribe();
        }
        if (this.textSubscription) {
            this.textSubscription.unsubscribe();
        }
        this.subscriptions.forEach(sub => {
            sub.unsubscribe();
        });
    }
}
