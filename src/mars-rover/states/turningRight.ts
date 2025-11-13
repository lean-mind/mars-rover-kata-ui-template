import {CommandError} from "./commandError";
import {State} from "./state";
import {Sensor} from "../sensor";
import {Direction} from "../direction";

export class TurningRight implements State {
    moveForward = (): CommandError => new CommandError("No se puede avanzar mientras se gira a la derecha")

    turnRight(compass: Sensor<Direction>): TurningRight {
        compass.updateValue(compass.getValue().toRight())

        return new TurningRight();
    }

    turnLeft = (): CommandError => new CommandError("No se puede girar hacia dos sentidos a la vez")

    toString(): string {
        return 'TurningRight'
    }
}