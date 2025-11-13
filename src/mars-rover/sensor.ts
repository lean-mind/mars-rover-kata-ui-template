export class Sensor<T> {
    private value: T

    constructor(initialValue: T) {
        this.value = initialValue;
    }

    getValue = (): T => this.value

    updateValue = (newValue: T): void => {
        this.value = newValue;
    }
}