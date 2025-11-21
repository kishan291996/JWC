import { ElementRef } from '@angular/core';
import { AllowedInputDirective } from './allowed-input.directive';

describe('AllowedInputDirective', () => {
  let elementRef: ElementRef<any>
  it('should create an instance', () => {
    const directive = new AllowedInputDirective(elementRef);
    expect(directive).toBeTruthy();
  });
});
