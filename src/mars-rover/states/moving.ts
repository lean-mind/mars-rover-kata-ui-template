import {Sensor} from "../sensor";
import {Position} from "../position";
import {State} from "./state";
import {CommandError} from "./commandError";
import {Direction, East, North, South, West} from "../direction";

export class Moving implements State {
    moveForward = (gps: Sensor<Position>, compass: Sensor<Direction>, presence: Sensor<boolean>): Moving | CommandError => {
        if (presence.getValue()) return new CommandError("No se puede avanza debido a un ostaculo")

        switch (compass.getValue().constructor) {
            case North:
                gps.updateValue(new Position(gps.getValue().x, gps.getValue().y + 1))
                break
            case East:
                gps.updateValue(new Position(gps.getValue().x + 1, gps.getValue().y))
                break
            case South:
                gps.updateValue(new Position(gps.getValue().x, gps.getValue().y - 1))
                break
            case West:
                gps.updateValue(new Position(gps.getValue().x - 1, gps.getValue().y))
                break
        }

        return new Moving()
    }

    turnRight = (): CommandError => new CommandError("No se puede girar en movimiento")

    turnLeft = (): CommandError => new CommandError("No se puede girar en movimiento")

    toString(): string {
        return 'Moving'
    }
}