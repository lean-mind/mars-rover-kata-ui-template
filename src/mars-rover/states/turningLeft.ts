import {State} from "./state";
import {Sensor} from "../sensor";
import {CommandError} from "./commandError";
import {Direction} from "../direction";

export class TurningLeft implements State {
    moveForward = (): CommandError => new CommandError("No se puede avanzar mientras se gira a la izquierda")

    turnRight = (): CommandError => new CommandError("No se puede girar hacia dos sentidos a la vez")

    turnLeft = (compass: Sensor<Direction>): TurningLeft => {
        compass.updateValue(compass.getValue().toLeft())

        return new TurningLeft()
    }

    toString(): string {
        return 'TurningLeft'
    }
}