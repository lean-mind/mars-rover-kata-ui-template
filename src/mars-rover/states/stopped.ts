import {Sensor} from "../sensor";
import {Position} from "../position";
import {Moving} from "./moving";
import {State} from "./state";
import {Direction, East, North, South, West} from "../direction";
import {TurningRight} from "./turningRight";
import {TurningLeft} from "./turningLeft";
import {CommandError} from "./commandError";

export class Stopped implements State {
    moveForward = (gps: Sensor<Position>, compass: Sensor<Direction>, presence: Sensor<boolean>): Moving => {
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

    turnRight(compass: Sensor<Direction>): TurningRight {
        compass.updateValue(compass.getValue().toRight())

        return new TurningRight();
    }

    turnLeft(compass: Sensor<Direction>): TurningLeft {
        compass.updateValue(compass.getValue().toLeft())

        return new TurningLeft()
    }

    toString(): string {
        return 'Stopped'
    }
}



// array direcciones ['N', 'S', 'E', 'W']
// operacion sobre eje x [0, 0, 1, -1]
// operacion sobre eje y [1, -1, 0, 0]
