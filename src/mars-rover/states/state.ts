import {Sensor} from "../sensor";
import {Position} from "../position";
import {Direction} from "../direction";

export interface State {
    moveForward(gps: Sensor<Position>, compass: Sensor<Direction>, presence: Sensor<boolean>): State
    turnRight(compass: Sensor<Direction>): State
    turnLeft(compass: Sensor<Direction>): State
    toString(): string
}