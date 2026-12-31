import {
    JoyrideStepService,
    ARROW_SIZE,
    DISTANCE_FROM_TARGET
} from './joyride-step.service';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { JoyrideBackdropService } from './joyride-backdrop.service';
import { EventListenerServiceFake } from '../test/fake/event-listener-fake.service';
import { EventListenerService } from './event-listener.service';
import { DocumentServiceFake } from '../test/fake/document-fake.service';
import { DomRefServiceFake } from '../test/fake/dom-fake.service';
import { StepDrawerServiceFake } from '../test/fake/step-drawer-fake.service';
import {
    JoyrideStepsContainerService,
    StepActionType
} from './joyride-steps-container.service';
import { DocumentService } from './document.service';
import { DomRefService } from './dom.service';
import { StepDrawerService } from './step-drawer.service';
import {
    JoyrideOptionsService,
    DEFAULT_TIMEOUT_BETWEEN_STEPS
} from './joyride-options.service';
import { JoyrideOptionsServiceFake } from '../test/fake/joyride-options-fake.service';
import { JoyrideBackdropServiceFake } from '../test/fake/joyride-backdrop-fake.service';
import { JoyrideStep } from '../models/joyride-step.class';
import { EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { RouterFake } from '../test/fake/router-fake.service';
import { JoyrideStepsContainerServiceFake } from '../test/fake/joyride-steps-container-fake.service';
import { LoggerService } from './logger.service';
import { LoggerFake } from '../test/fake/logger-fake.service';
import { JoyrideStepOutOfRange } from '../models/joyride-error.class';

describe('JoyrideStepService', () => {
    let joyrideStepService: JoyrideStepService;
    let eventListenerService: EventListenerServiceFake;
    let backdropService: JoyrideBackdropServiceFake;
    let documentService: DocumentServiceFake;
    let stepsContainerService: JoyrideStepsContainerServiceFake;
    let domRefService: DomRefServiceFake;
    let stepDrawerService: StepDrawerServiceFake;
    let logger: LoggerFake;
    let router: RouterFake;
    let optionsService: JoyrideOptionsServiceFake;

    let FAKE_STEPS = <any>[];
    let STEP0: JoyrideStep = new JoyrideStep();
    let STEP1: JoyrideStep = new JoyrideStep();
    let STEP2: JoyrideStep = new JoyrideStep();
    let FAKE_WINDOW: {
        innerHeight: number;
        scrollY?: number;
        scrollTo: jasmine.Spy;
        scrollBy?: jasmine.Spy;
    };
    let FAKE_DOCUMENT: {
        body: { scrollHeight: number };
        documentElement?: { style: { scrollBehavior: string } };
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                JoyrideStepService,
                { provide: Router, useClass: RouterFake },
                {
                    provide: JoyrideBackdropService,
                    useClass: JoyrideBackdropServiceFake
                },
                {
                    provide: EventListenerService,
                    useClass: EventListenerServiceFake
                },
                {
                    provide: JoyrideStepsContainerService,
                    useClass: JoyrideStepsContainerServiceFake
                },
                { provide: DocumentService, useClass: DocumentServiceFake },
                { provide: DomRefService, useClass: DomRefServiceFake },
                { provide: StepDrawerService, useClass: StepDrawerServiceFake },
                {
                    provide: JoyrideOptionsService,
                    useClass: JoyrideOptionsServiceFake
                },
                { provide: LoggerService, useClass: LoggerFake }
            ]
        });
    });

    beforeEach(() => {
        domRefService = TestBed.inject(DomRefService) as unknown as DomRefServiceFake;
        FAKE_WINDOW = {
            innerHeight: 200,
            scrollTo: jasmine.createSpy('scrollTo')
        };
        FAKE_DOCUMENT = { body: { scrollHeight: 106 } };
        domRefService.getNativeWindow.and.returnValue(FAKE_WINDOW);
        domRefService.getNativeDocument.and.returnValue(FAKE_DOCUMENT);

        joyrideStepService = TestBed.inject(JoyrideStepService);
        eventListenerService = TestBed.inject(EventListenerService) as unknown as EventListenerServiceFake;
        backdropService = TestBed.inject(JoyrideBackdropService) as unknown as JoyrideBackdropServiceFake;
        documentService = TestBed.inject(DocumentService) as unknown as DocumentServiceFake;
        stepsContainerService = TestBed.inject(JoyrideStepsContainerService) as unknown as JoyrideStepsContainerServiceFake;
        stepDrawerService = TestBed.inject(StepDrawerService) as unknown as StepDrawerServiceFake;
        logger = TestBed.inject(LoggerService) as unknown as LoggerFake;
        router = TestBed.inject(Router) as unknown as RouterFake;
        optionsService = TestBed.inject(JoyrideOptionsService) as unknown as JoyrideOptionsServiceFake;

        STEP0 = createNewStep('nav');
        STEP1 = createNewStep('credits');
        STEP2 = createNewStep('side-panel');

        FAKE_STEPS = [STEP0, STEP1, STEP2];
        stepsContainerService.get.and.returnValues(...FAKE_STEPS);
        optionsService.getWaitingTime.and.returnValue(
            DEFAULT_TIMEOUT_BETWEEN_STEPS
        );
    });

    function createNewStep(nextStepName: string = '') {
        let step: any = new JoyrideStep();
        let stepTargetViewContainer = {
            element: { nativeElement: { scrollIntoView: () => {} } },
            remove: jasmine.createSpy('remove')
        };
        step.targetViewContainer = stepTargetViewContainer;
        step.prevCliked = new EventEmitter();
        step.nextClicked = new EventEmitter();
        step.tourDone = new EventEmitter();
        step.nextStepName = nextStepName;

        return step;
    }

    describe('At the beginning', () => {
        it('should start listening to scroll events', () => {
            expect(
                eventListenerService.startListeningScrollEvents
            ).toHaveBeenCalledTimes(1);
        });
    });

    describe('when eventListener.scrollEvent publish', () => {
        it("should call backdropService.redraw with the right 'scroll' parameter", fakeAsync(() => {
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            eventListenerService.scrollEvent.next(240);

            expect(backdropService.redraw).toHaveBeenCalledWith(
                jasmine.objectContaining(STEP0),
                240
            );
        }));

        it('should NOT call backdropService.redraw if the tour is not started yet', () => {
            eventListenerService.scrollEvent.next(240);

            expect(backdropService.redraw).not.toHaveBeenCalled();
        });
    });

    describe('when eventListener.resizeEvent publish', () => {
        it('should call backdropService.redrawTarget', fakeAsync(() => {
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS); //wait for the first step
            eventListenerService.resizeEvent.next(undefined);

            expect(backdropService.redrawTarget).toHaveBeenCalled();
        }));
    });

    describe('close()', () => {
        beforeEach(fakeAsync(() => {
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            joyrideStepService.close();
        }));
        it('should call backDropService.remove', () => {
            expect(backdropService.remove).toHaveBeenCalled();
        });
        it('should remove the step calling stepDrawerService.remove', () => {
            expect(stepDrawerService.remove).toHaveBeenCalledTimes(
                DEFAULT_TIMEOUT_BETWEEN_STEPS
            );
            expect(stepDrawerService.remove).toHaveBeenCalledWith(STEP0);
        });
        it('should scroll to 0, 0', () => {
            expect(FAKE_WINDOW.scrollTo).toHaveBeenCalledWith(0, 0);
        });
        it('should call eventListener.stopListeningResizeEvents', () => {
            expect(
                eventListenerService.stopListeningResizeEvents
            ).toHaveBeenCalledTimes(DEFAULT_TIMEOUT_BETWEEN_STEPS);
        });
    });

    describe('startTour()', () => {
        beforeEach(fakeAsync(() => {
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
        }));
        it('should call documentService.setDocumentHeight', () => {
            expect(documentService.setDocumentHeight).toHaveBeenCalled();
        });
        it('should call stepsContainerService.initSteps', () => {
            expect(stepsContainerService.init).toHaveBeenCalled();
        });
        it('should call stepsContainerService.get with StepActionType.NEXT', () => {
            expect(stepsContainerService.get).toHaveBeenCalledWith(
                StepActionType.NEXT
            );
        });

        it('should navigate to the step route if the step has a route', fakeAsync(() => {
            stepsContainerService.getStepRoute.and.returnValue('route1');
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(router.navigate).toHaveBeenCalledWith(['route1']);
        }));

        it('should NOT navigate to the step route if the step does not have a route', fakeAsync(() => {
            stepsContainerService.getStepRoute.and.returnValue(null);
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(router.navigate).not.toHaveBeenCalled();
        }));

        describe('if stepsContainerService.get returns a null step', () => {
            let tryShowSpy: jasmine.Spy;
            beforeEach(() => {
                tryShowSpy = spyOn<any>(
                    joyrideStepService,
                    'tryShowStep'
                ).and.callThrough();
            });

            it('should call tryShowStep twice if the first step is NOT null', fakeAsync(() => {
                stepsContainerService.get.and.returnValues(STEP0);
                joyrideStepService.startTour();
                tick(DEFAULT_TIMEOUT_BETWEEN_STEPS * 3);

                expect(tryShowSpy).toHaveBeenCalledTimes(1);
            }));

            it('should call tryShowStep twice if the first step is null', fakeAsync(() => {
                stepsContainerService.get.and.returnValues(null, STEP0);
                joyrideStepService.startTour();
                tick(3);

                expect(tryShowSpy).toHaveBeenCalledTimes(2);
            }));
        });

        describe('if stepsContainerService.get returns an undefined step', () => {
            let tryShowSpy: jasmine.Spy;
            beforeEach(() => {
                tryShowSpy = spyOn<any>(
                    joyrideStepService,
                    'tryShowStep'
                ).and.callThrough();
            });

            it('should call tryShowStep twice if the first step is NOT undefined', fakeAsync(() => {
                stepsContainerService.get.and.returnValues(STEP0);
                joyrideStepService.startTour();
                tick(DEFAULT_TIMEOUT_BETWEEN_STEPS * 3);

                expect(tryShowSpy).toHaveBeenCalledTimes(1);
            }));

            it('should call tryShowStep twice if the first step is null', fakeAsync(() => {
                stepsContainerService.get.and.returnValues(undefined, STEP0);
                joyrideStepService.startTour();
                tick(DEFAULT_TIMEOUT_BETWEEN_STEPS * 3);

                expect(tryShowSpy).toHaveBeenCalledTimes(2);
            }));
        });

        describe('if stepsContainerService.get throw a JoyrideStepOutOfRange error', () => {
            let closeSpy: jasmine.Spy;
            beforeEach(fakeAsync(() => {
                closeSpy = spyOn(joyrideStepService, 'close');
                stepsContainerService.get.and.callFake(() => {
                    throw new JoyrideStepOutOfRange('fake error');
                });
                joyrideStepService.startTour();
                tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            }));

            it('should log an error', () => {
                expect(logger.error).toHaveBeenCalledWith(
                    'Forcing the tour closure: First or Last step not found in the DOM.'
                );
            });

            it('should close the tour', () => {
                expect(closeSpy).toHaveBeenCalled();
            });
        });
    });

    describe('next', () => {
        beforeEach(fakeAsync(() => {
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            backdropService.draw.calls.reset();
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
        }));
        it('should remove the step calling stepDrawerService.remove', () => {
            expect(stepDrawerService.remove).toHaveBeenCalledTimes(1);
            expect(stepDrawerService.remove).toHaveBeenCalledWith(STEP0);
        });
        it('should call stepsContainerService.get with StepActionType.NEXT twice', () => {
            expect(stepsContainerService.get.calls.argsFor(0)).toEqual([
                StepActionType.NEXT
            ]);
            expect(stepsContainerService.get.calls.argsFor(1)).toEqual([
                StepActionType.NEXT
            ]);
        });
        it('should call stepsContainerService.get with StepActionType.NEXT three times', fakeAsync(() => {
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            expect(stepsContainerService.get.calls.argsFor(0)).toEqual([
                StepActionType.NEXT
            ]);
            expect(stepsContainerService.get.calls.argsFor(0)).toEqual([
                StepActionType.NEXT
            ]);
            expect(stepsContainerService.get.calls.argsFor(0)).toEqual([
                StepActionType.NEXT
            ]);
        }));
        it('should call backDropService.draw', () => {
            expect(backdropService.draw).toHaveBeenCalledTimes(
                DEFAULT_TIMEOUT_BETWEEN_STEPS
            );
            expect(backdropService.draw).toHaveBeenCalledWith(STEP1);
        });
    });

    describe('prev()', () => {
        beforeEach(fakeAsync(() => {
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
        }));
        describe('after at least one next() call', () => {
            beforeEach(fakeAsync(() => {
                joyrideStepService.next();
                tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
                backdropService.draw.calls.reset();
                stepsContainerService.get.calls.reset();
                stepDrawerService.remove.calls.reset();
                joyrideStepService.prev();
                tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            }));
            it('should remove the step calling stepDrawerService.remove', () => {
                expect(stepDrawerService.remove).toHaveBeenCalledTimes(1);
                expect(stepDrawerService.remove).toHaveBeenCalledWith(STEP1);
            });
            it('should call stepsContainerService.get with StepActionType.PREV', () => {
                expect(stepsContainerService.get).toHaveBeenCalledWith(
                    StepActionType.PREV
                );
            });
            it('should call backDropService.draw', () => {
                expect(backdropService.draw).toHaveBeenCalledTimes(1);
                expect(backdropService.draw).toHaveBeenCalledWith(STEP2);
            });
        });
    });

    describe('when documentService.isElementBeyondOthers returns true once', () => {
        beforeEach(fakeAsync(() => {
            documentService.isElementBeyondOthers.and.returnValues(2, 3);
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
        }));
        it('should call documentService.scrollToTheTop when startTour() is called', () => {
            expect(documentService.scrollToTheTop).toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).not.toHaveBeenCalled();
        });
        it('should call documentService.scrollToTheTop when prev() is called ', fakeAsync(() => {
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            joyrideStepService.prev();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(documentService.scrollToTheTop).toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).not.toHaveBeenCalled();
        }));
        it('should call documentService.scrollToTheTop when next() is called ', fakeAsync(() => {
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(documentService.scrollToTheTop).toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).not.toHaveBeenCalled();
        }));
    });

    describe('when documentService.isElementBeyondOthers returns true twice', () => {
        beforeEach(fakeAsync(() => {
            documentService.isElementBeyondOthers.and.returnValues(2, 2);
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
        }));
        it('should call both documentService.scrollToTheTop and scrollToTheBottom when startTour() is called ', () => {
            expect(documentService.scrollToTheTop).toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).toHaveBeenCalled();
        });
        it('should scroll both documentService.scrollToTheTop and scrollToTheBottom when prev() is called ', fakeAsync(() => {
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            joyrideStepService.prev();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(documentService.scrollToTheTop).toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).toHaveBeenCalled();
        }));
        it('should scroll both documentService.scrollToTheTop and scrollToTheBottom when next() is called ', fakeAsync(() => {
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(documentService.scrollToTheTop).toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).toHaveBeenCalled();
        }));
    });

    describe('when documentService.isElementBeyondOthers returns false for three times', () => {
        beforeEach(fakeAsync(() => {
            documentService.isElementBeyondOthers.and.returnValues(3, 3, 3);
            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
        }));
        it('should NOT call documentService.scroll top, bottom when startTour() is called', () => {
            expect(documentService.scrollToTheTop).not.toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).not.toHaveBeenCalled();
        });
        it('should NOT scroll to 0, 0 when prev() is called ', fakeAsync(() => {
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);
            joyrideStepService.prev();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(documentService.scrollToTheTop).not.toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).not.toHaveBeenCalled();
        }));
        it('should NOT scroll to 0, 0 when next() is called ', fakeAsync(() => {
            joyrideStepService.next();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            expect(documentService.scrollToTheTop).not.toHaveBeenCalled();
            expect(documentService.scrollToTheBottom).not.toHaveBeenCalled();
        }));
    });

    describe('when getWaitingTime returns a timeout different from the default one', () => {
        beforeEach(() => {
            optionsService.getWaitingTime.and.returnValue(200);
        });

        it('should get the step after the timeout milliseconds', fakeAsync(() => {
            joyrideStepService.startTour();
            tick(200);

            expect(stepsContainerService.get).toHaveBeenCalledTimes(1);
        }));

        it('should not get the step before the timeout milliseconds', fakeAsync(() => {
            joyrideStepService.startTour();
            tick(199);

            expect(stepsContainerService.get).not.toHaveBeenCalledTimes(1);
            tick(1);
        }));

        it('should NOT call backdrop.remove if timeout is < 100 millisecons', fakeAsync(() => {
            optionsService.getWaitingTime.and.returnValue(99);
            joyrideStepService.startTour();
            tick(99);

            expect(backdropService.remove).not.toHaveBeenCalledTimes(1);
        }));

        it('should call backdrop.remove if timeout is > 100 millisecons', fakeAsync(() => {
            optionsService.getWaitingTime.and.returnValue(150);
            joyrideStepService.startTour();
            tick(150);

            expect(backdropService.remove).toHaveBeenCalledTimes(1);
        }));
    });

    describe('scrollIfStepAndTargetAreNotVisible()', () => {
        beforeEach(() => {
            FAKE_WINDOW.innerHeight = 420; // visible height without scrollbar = 400
            FAKE_WINDOW.scrollY = 100;
            FAKE_WINDOW.scrollBy = jasmine.createSpy('scrollBy');
            FAKE_DOCUMENT.documentElement = { style: { scrollBehavior: 'smooth' } };
            optionsService.getScrollOffset.and.returnValue(0);
        });

        it('should scroll down once with instant behavior when the bottom of the step is hidden', fakeAsync(() => {
            const step = createNewStep('bottom-step');
            step.position = 'bottom';
            step.stepInstance = { targetHeight: 100, stepHeight: 120 };
            documentService.getElementAbsoluteTop.and.returnValue(350);
            stepsContainerService.get.and.returnValues(step);

            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            const expectedBottom = 350 + 100 + 120 + ARROW_SIZE + DISTANCE_FROM_TARGET;
            const expectedDelta = expectedBottom - (100 + 400);
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledTimes(1);
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledWith({
                top: expectedDelta,
                left: 0,
                behavior: 'instant'
            });
        }));

        it('should respect scrollOffset when the target is hidden under a sticky header', fakeAsync(() => {
            optionsService.getScrollOffset.and.returnValue(72);
            const step = createNewStep('sticky-top');
            step.position = 'bottom';
            step.stepInstance = { targetHeight: 50, stepHeight: 100 };
            documentService.getElementAbsoluteTop.and.returnValue(120);
            stepsContainerService.get.and.returnValues(step);

            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            // visibleTop = 100 + 72 = 172; targetTop = 120 => delta = -52
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledTimes(1);
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledWith({
                top: -52,
                left: 0,
                behavior: 'instant'
            });
        }));

        it('should keep top popover visible below scrollOffset for a tall position: top step', fakeAsync(() => {
            optionsService.getScrollOffset.and.returnValue(60);
            FAKE_WINDOW.scrollY = 0;
            const step = createNewStep('tall-top');
            step.position = 'top';
            step.stepInstance = { targetHeight: 400, stepHeight: 150 };
            documentService.getElementAbsoluteTop.and.returnValue(200);
            stepsContainerService.get.and.returnValues(step);

            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            // totalTargetTop = 200 - (150 + 10 + 15) = 25; totalTargetBottom = 600 (> 400 => raw delta 200)
            // 25 - 200 = -175 < visibleTop (60), so clamp to 25 - 60 = -35
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledTimes(1);
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledWith({
                top: -35,
                left: 0,
                behavior: 'instant'
            });
        }));

        it('should keep bottom popover buttons visible in viewport for a tall position: bottom step', fakeAsync(() => {
            FAKE_WINDOW.scrollY = 0;
            const step = createNewStep('tall-bottom');
            step.position = 'bottom';
            step.stepInstance = { targetHeight: 380, stepHeight: 140 };
            documentService.getElementAbsoluteTop.and.returnValue(100);
            stepsContainerService.get.and.returnValues(step);

            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            // totalTargetBottom = 100 + 380 + 140 + 10 + 15 = 645; viewportBottom = 400 => delta = 245
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledTimes(1);
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledWith({
                top: 245,
                left: 0,
                behavior: 'instant'
            });
        }));

        it('should fall back to scrollBy(0, delta) and restore scrollBehavior if options form throws', fakeAsync(() => {
            const step = createNewStep('fallback-step');
            step.position = 'bottom';
            step.stepInstance = { targetHeight: 100, stepHeight: 120 };
            documentService.getElementAbsoluteTop.and.returnValue(350);
            stepsContainerService.get.and.returnValues(step);

            let observedBehaviorDuringFallback = '';
            FAKE_WINDOW.scrollBy.and.callFake((arg1: any) => {
                if (typeof arg1 === 'object') {
                    throw new TypeError('Unsupported ScrollBehavior');
                }
                observedBehaviorDuringFallback = FAKE_DOCUMENT.documentElement.style.scrollBehavior;
            });

            joyrideStepService.startTour();
            tick(DEFAULT_TIMEOUT_BETWEEN_STEPS);

            const expectedDelta = 350 + 100 + 120 + ARROW_SIZE + DISTANCE_FROM_TARGET - 500;
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledTimes(2);
            expect(FAKE_WINDOW.scrollBy).toHaveBeenCalledWith(0, expectedDelta);
            expect(observedBehaviorDuringFallback).toBe('auto');
            expect(FAKE_DOCUMENT.documentElement.style.scrollBehavior).toBe('smooth');
        }));
    });

    describe('close() cancels pending steps (#60)', () => {
        it('should NOT draw step 0 or backdrop if close() is called before waitingTime elapses', fakeAsync(() => {
            optionsService.getWaitingTime.and.returnValue(200);
            joyrideStepService.startTour();
            joyrideStepService.close();
            tick(200);

            expect(stepDrawerService.draw).not.toHaveBeenCalled();
            expect(backdropService.draw).not.toHaveBeenCalled();
        }));

        it('should NOT draw step 1 if close() is called immediately after next() before waitingTime elapses', fakeAsync(() => {
            optionsService.getWaitingTime.and.returnValue(200);
            joyrideStepService.startTour();
            tick(200);
            expect(stepDrawerService.draw).toHaveBeenCalledTimes(1);

            joyrideStepService.next();
            joyrideStepService.close();
            tick(200);

            expect(stepDrawerService.draw).toHaveBeenCalledTimes(1);
        }));
    });
});
