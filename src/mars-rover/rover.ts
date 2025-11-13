import {Sensor} from "./sensor";
import {Position} from "./position";
import {Stopped} from "./states/stopped";
import {Direction, South} from "./direction";
import {State} from "./states/state";

export type Telemetry = { state: State, position: Position, direction: Direction }

export type OnStateChangeAction = (statusNotification: Telemetry) => void

class Sensors {
    gps: Sensor<Position>
    compass: Sensor<Direction>
    presence: Sensor<boolean>

    constructor(gps: Sensor<Position>, compass: Sensor<Direction>, presence: Sensor<boolean>) {
        this.gps = gps
        this.compass = compass
        this.presence = presence
    }
}

export interface RoverDependencies {
    initialPosition?: Position
    initialDirection?: Direction
    initialObstaclePresence?: boolean
    onStateChangeAction?: OnStateChangeAction
}

export class Rover {
    protected state: State
    sensors: Sensors
    private onStateChangeAction: OnStateChangeAction;

    constructor({
                    initialPosition = new Position(0, 0),
                    initialDirection = new South(),
                    initialObstaclePresence = false,
                    onStateChangeAction = () => {}
                }: RoverDependencies) {
        this.onStateChangeAction = onStateChangeAction!
        const gps = new Sensor<Position>(initialPosition)
        const compass = new Sensor<Direction>(initialDirection)
        const presence = new Sensor<boolean>(initialObstaclePresence)

        this.state = new Stopped()
        this.sensors = new Sensors(gps, compass, presence)

        this.onStateChangeAction({ state: this.state, direction: initialDirection!, position: initialPosition!})
    }

    moveForward = () => {
        this.state = this.state.moveForward(this.sensors.gps, this.sensors.compass, this.sensors.presence)
        this.notifyStateChange();
    }

    turnRight = () => {
        this.state = this.state.turnRight(this.sensors.compass)
        this.notifyStateChange();
    }

    turnLeft = () => {
        this.state = this.state.turnLeft(this.sensors.compass)
        this.notifyStateChange();
    }

    private notifyStateChange() {
        this.onStateChangeAction({
            state: this.state,
            direction: this.sensors.compass.getValue(),
            position: this.sensors.gps.getValue()
        })
        setTimeout(() => {
            this.state = new Stopped();
            this.onStateChangeAction({
                state: this.state,
                direction: this.sensors.compass.getValue(),
                position: this.sensors.gps.getValue()
            })
        }, 500)

    }
}