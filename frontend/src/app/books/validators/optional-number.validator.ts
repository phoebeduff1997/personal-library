import {AbstractControl, ValidationErrors, ValidatorFn} from '@angular/forms';

export class OptionalNumberValidator {

    static isOptionalNumberValidatior(): ValidatorFn {
        return (control: AbstractControl): ValidationErrors | null => {
            if (isNaN(control?.value)) {
                return {
                    number: true
                }
            }
            return null;
        }
    }
}
