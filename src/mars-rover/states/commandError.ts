import {State} from "./state";


export class CommandError implements State{
    error: string

    constructor(errorMessage: string) {
        this.error = errorMessage
    }

    moveForward = (): CommandError => this
    turnRight = (): CommandError => this

    turnLeft = (): CommandError => this

    toString(): string {
        return 'CommandError'
    }
}