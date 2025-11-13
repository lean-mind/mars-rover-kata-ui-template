import {OnStateChangeAction, Rover} from "./rover";


export enum Command {
    Forward,
    Left,
    Right
}

export class Switchboard { // panel de control
    private commands: Command[]
    rover: Rover

    constructor(commands: Command[], onStateChangeAction: OnStateChangeAction) {
        this.commands = commands
        this.rover = new Rover({onStateChangeAction})
    }

    execute = async (): Promise<void> => {
        for (const command of this.commands) {
            await this.sleep(500)
            switch (command) {
                case Command.Forward:
                    this.rover.moveForward()
                    break
                case Command.Left:
                    this.rover.turnLeft()
                    break
                case Command.Right:
                    this.rover.turnRight()
                    break
                default:
            }

        }
    }

    private sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
}