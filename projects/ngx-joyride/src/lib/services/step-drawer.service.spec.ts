import { TestBed } from '@angular/core/testing';
import { ApplicationRef } from '@angular/core';
import { StepDrawerService } from './step-drawer.service';
import { JoyrideStep } from '../models/joyride-step.class';
import { JoyrideStepsContainerService } from './joyride-steps-container.service';
import { JoyrideStepsContainerServiceFake } from '../test/fake/joyride-steps-container-fake.service';
import { EventListenerService } from './event-listener.service';
import { EventListenerServiceFake } from '../test/fake/event-listener-fake.service';
import { DocumentService } from './document.service';
import { DocumentServiceFake } from '../test/fake/document-fake.service';
import { LoggerService } from './logger.service';
import { LoggerFake } from '../test/fake/logger-fake.service';
import { JoyrideOptionsService } from './joyride-options.service';
import { JoyrideOptionsServiceFake } from '../test/fake/joyride-options-fake.service';
import { JoyrideStepService } from './joyride-step.service';
import { JoyrideStepFakeService } from '../test/fake/joyride-step-fake.service';
import { TemplatesService } from './templates.service';
import { TemplatesFakeService } from '../test/fake/templates-fake.service';
import { FakeElementRef, FakeViewContainerRef } from '../test/fake/dom-elements-fake.class';

describe('StepDrawerService', () => {
    let stepDrawerService: StepDrawerService;
    let appRef: ApplicationRef;
    let optionsService: JoyrideOptionsServiceFake;
    let stepsContainerService: JoyrideStepsContainerServiceFake;
    let documentService: DocumentServiceFake;
    let step: JoyrideStep;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                StepDrawerService,
                { provide: JoyrideStepsContainerService, useClass: JoyrideStepsContainerServiceFake },
                { provide: EventListenerService, useClass: EventListenerServiceFake },
                { provide: DocumentService, useClass: DocumentServiceFake },
                { provide: LoggerService, useClass: LoggerFake },
                { provide: JoyrideOptionsService, useClass: JoyrideOptionsServiceFake },
                { provide: JoyrideStepService, useClass: JoyrideStepFakeService },
                { provide: TemplatesService, useClass: TemplatesFakeService }
            ]
        });

        stepDrawerService = TestBed.inject(StepDrawerService);
        appRef = TestBed.inject(ApplicationRef);
        optionsService = TestBed.inject(JoyrideOptionsService) as unknown as JoyrideOptionsServiceFake;
        stepsContainerService = TestBed.inject(JoyrideStepsContainerService) as unknown as JoyrideStepsContainerServiceFake;
        documentService = TestBed.inject(DocumentService) as unknown as DocumentServiceFake;

        optionsService.getCustomTexts.and.returnValue({});
        optionsService.getThemeColor.and.returnValue('#3b5560');
        stepsContainerService.getStepNumber.and.returnValue(1);
        stepsContainerService.getStepsCount.and.returnValue(2);
        documentService.getElementAbsoluteTop.and.returnValue(100);
        documentService.getElementAbsoluteLeft.and.returnValue(100);
        documentService.getDocumentHeight.and.returnValue(800);

        step = new JoyrideStep();
        step.name = 'myStep';
        step.position = 'bottom';
        step.title.next('Title');
        step.text.next('Text');
        step.targetViewContainer = new FakeViewContainerRef(new FakeElementRef(10, 15));
    });

    afterEach(() => {
        stepDrawerService.remove(step);
    });

    describe('draw', () => {
        it('should call applicationRef.attachView and append the step element to document.body', () => {
            const attachSpy = spyOn(appRef, 'attachView').and.callThrough();

            stepDrawerService.draw(step);

            expect(attachSpy).toHaveBeenCalledTimes(1);
            expect(document.body.querySelector('#joyride-step-myStep')).not.toBeNull();
        });

        it('should set step.stepInstance with the step instance', () => {
            stepDrawerService.draw(step);

            expect(step.stepInstance.step.name).toEqual('myStep');
        });
    });

    describe('remove', () => {
        it('should call applicationRef.detachView and remove the element from document.body', () => {
            const detachSpy = spyOn(appRef, 'detachView').and.callThrough();

            stepDrawerService.draw(step);
            stepDrawerService.remove(step);

            expect(detachSpy).toHaveBeenCalledTimes(1);
            expect(document.body.querySelector('#joyride-step-myStep')).toBeNull();
        });

        it('should NOT throw when removing a step that was never drawn or was already removed (#686)', () => {
            const undrawnStep = new JoyrideStep();
            undrawnStep.name = 'neverDrawn';

            expect(() => stepDrawerService.remove(undrawnStep)).not.toThrow();

            const detachSpy = spyOn(appRef, 'detachView').and.callThrough();
            step.name = 'drawnOnce';
            stepDrawerService.draw(step);
            stepDrawerService.remove(step);
            expect(() => stepDrawerService.remove(step)).not.toThrow();
            expect(detachSpy).toHaveBeenCalledTimes(1);
        });
    });
});
