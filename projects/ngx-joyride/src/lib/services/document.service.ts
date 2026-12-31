import { Injectable, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { DomRefService } from './dom.service';
import { isPlatformBrowser } from "@angular/common";

export interface IDocumentService {
    getElementFixedTop(elementRef: ElementRef): number;

    getElementFixedLeft(elementRef: ElementRef);

    getElementAbsoluteTop(elementRef: ElementRef);

    getElementAbsoluteLeft(elementRef: ElementRef);

    setDocumentHeight();

    getDocumentHeight(): number;
    getScrollOffsets(): { x: number; y: number };
    isParentScrollable(elementRef: ElementRef): boolean;
    isElementBeyondOthers(
        elementRef: ElementRef,
        isElementFixed: boolean,
        keywordToDiscard: string
    ): number;
    scrollToTheTop(elementRef: ElementRef): void;
    scrollToTheBottom(elementRef: ElementRef): void;
}

@Injectable()
export class DocumentService implements IDocumentService {
    private documentHeight: number;

    constructor(private readonly DOMService: DomRefService, @Inject(PLATFORM_ID) platformId: Object) {
        if (!isPlatformBrowser(platformId)) {
            return;
        }
        this.setDocumentHeight();
        var doc = DOMService.getNativeDocument();
        if (doc && !doc.elementsFromPoint) {
            // IE 11 - Edge browsers
            doc.elementsFromPoint = this.elementsFromPoint.bind(this);
        }
    }

    getElementFixedTop(elementRef: ElementRef) {
        return elementRef.nativeElement.getBoundingClientRect().top;
    }

    getElementFixedLeft(elementRef: ElementRef) {
        return elementRef.nativeElement.getBoundingClientRect().left;
    }

    getElementAbsoluteTop(elementRef: ElementRef) {
        const scrollOffsets = this.getScrollOffsets();
        return (
            elementRef.nativeElement.getBoundingClientRect().top +
            scrollOffsets.y
        );
    }

    getElementAbsoluteLeft(elementRef: ElementRef) {
        const scrollOffsets = this.getScrollOffsets();
        return (
            elementRef.nativeElement.getBoundingClientRect().left +
            scrollOffsets.x
        );
    }

    setDocumentHeight() {
        this.documentHeight = this.calculateDocumentHeight();
    }

    getDocumentHeight() {
        return this.documentHeight;
    }

    isParentScrollable(elementRef: ElementRef): boolean {
        return (
            this.getFirstScrollableParent(elementRef.nativeElement) !==
            this.DOMService.getNativeDocument().body
        );
    }

    isElementBeyondOthers(
        elementRef: ElementRef,
        isElementFixed: boolean,
        keywordToDiscard: string
    ) {
        const rect = elementRef.nativeElement.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const insetY = rect.height > 2 ? 1 : rect.height / 2;
        const y1 = rect.top + insetY;
        const y2 = rect.top + rect.height - insetY;

        const elements1 = this.DOMService.getNativeDocument().elementsFromPoint(
            x,
            y1
        );
        const elements2 = this.DOMService.getNativeDocument().elementsFromPoint(
            x,
            y2
        );

        if (elements1.length === 0 || elements2.length === 0) return 1;
        if (
            !this.isElementOrDescendant(
                elementRef.nativeElement,
                this.getFirstElementWithoutKeyword(elements1, keywordToDiscard)
            ) ||
            !this.isElementOrDescendant(
                elementRef.nativeElement,
                this.getFirstElementWithoutKeyword(elements2, keywordToDiscard)
            )
        ) {
            return 2;
        }
        return 3;
    }

    scrollIntoView(elementRef: ElementRef, isElementFixed: boolean): void {
        const firstScrollableParent = this.getFirstScrollableParent(
            elementRef.nativeElement
        );
        const top = isElementFixed
            ? this.getElementFixedTop(elementRef)
            : this.getElementAbsoluteTop(elementRef);
        if (
            firstScrollableParent !== this.DOMService.getNativeDocument().body
        ) {
            if (firstScrollableParent.scrollTo) {
                firstScrollableParent.scrollTo(0, top - 150);
            } else {
                // IE 11 - Edge browsers
                firstScrollableParent.scrollTop = top - 150;
            }
        } else {
            this.DOMService.getNativeWindow().scrollTo(0, top - 150);
        }
    }

    scrollToTheTop(elementRef: ElementRef): void {
        const firstScrollableParent = this.getFirstScrollableParent(
            elementRef.nativeElement
        );
        if (
            firstScrollableParent !== this.DOMService.getNativeDocument().body
        ) {
            if (firstScrollableParent.scrollTo) {
                firstScrollableParent.scrollTo(0, 0);
            } else {
                // IE 11 - Edge browsers
                firstScrollableParent.scrollTop = 0;
            }
        } else {
            this.DOMService.getNativeWindow().scrollTo(0, 0);
        }
    }

    scrollToTheBottom(elementRef: ElementRef): void {
        const firstScrollableParent = this.getFirstScrollableParent(
            elementRef.nativeElement
        );
        if (
            firstScrollableParent !== this.DOMService.getNativeDocument().body
        ) {
            if (firstScrollableParent.scrollTo) {
                firstScrollableParent.scrollTo(
                    0,
                    this.DOMService.getNativeDocument().body.scrollHeight
                );
            } else {
                // IE 11 - Edge browsers
                firstScrollableParent.scrollTop =
                    firstScrollableParent.scrollHeight -
                    firstScrollableParent.clientHeight;
            }
        } else {
            this.DOMService.getNativeWindow().scrollTo(
                0,
                this.DOMService.getNativeDocument().body.scrollHeight
            );
        }
    }

    private getFirstScrollableParent(node: any) {
        const regex = /(auto|scroll|overlay)/;

        const style = (node: any, prop: any) =>
            this.DOMService.getNativeWindow()
                .getComputedStyle(node, null)
                .getPropertyValue(prop);

        const scroll = (node: any) =>
            regex.test(
                style(node, 'overflow') +
                    style(node, 'overflow-y') +
                    style(node, 'overflow-x')
            );

        const scrollparent = (node: any): any => {
            return !node || node === this.DOMService.getNativeDocument().body
                ? this.DOMService.getNativeDocument().body
                : scroll(node)
                ? node
                : scrollparent(node.parentNode);
        };

        return scrollparent(node);
    }

    private calculateDocumentHeight() {
        const documentRef = this.DOMService.getNativeDocument();
        return Math.max(
            documentRef.body.scrollHeight,
            documentRef.documentElement.scrollHeight,
            documentRef.body.offsetHeight,
            documentRef.documentElement.offsetHeight,
            documentRef.body.clientHeight,
            documentRef.documentElement.clientHeight
        );
    }

    getScrollOffsets(): { x: number; y: number } {
        const winReference = this.DOMService.getNativeWindow();
        const docReference = this.DOMService.getNativeDocument();

        // This works for all browsers except IE versions 8 and before
        if (winReference.pageXOffset != null)
            return { x: winReference.pageXOffset, y: winReference.pageYOffset };

        // For IE (or any browser) in Standards mode
        if (docReference.compatMode == 'CSS1Compat')
            return {
                x: docReference.documentElement.scrollLeft,
                y: docReference.documentElement.scrollTop
            };

        // For browsers in Quirks mode
        return {
            x: docReference.body.scrollLeft,
            y: docReference.body.scrollTop
        };
    }

    private elementsFromPoint(x, y) {
        var parents = [];
        var parent = void 0;
        do {
            const elem = this.DOMService.getNativeDocument().elementFromPoint(
                x,
                y
            );
            if (elem && parent !== elem) {
                parent = elem;
                parents.push(parent);
                parent.style.pointerEvents = 'none';
            } else {
                parent = false;
            }
        } while (parent);
        parents.forEach(function(parent) {
            return (parent.style.pointerEvents = 'all');
        });
        return parents;
    }

    private isElementOrDescendant(target: any, hit: any): boolean {
        if (!hit) {
            return false;
        }
        return (
            hit === target ||
            (typeof target.contains === 'function' && target.contains(hit))
        );
    }

    private getFirstElementWithoutKeyword(
        elements: Element[],
        keyword: string
    ): Element {
        for (const element of elements) {
            if (element && !element.classList.toString().includes(keyword)) {
                return element;
            }
        }
        return undefined;
    }
}
