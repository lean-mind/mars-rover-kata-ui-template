import {Command, Switchboard} from "./mars-rover/switchboard";
import {Telemetry} from "./mars-rover/rover";

interface SubscribeInput {
    movementCommandsInputId: string;
    worldId: string;
    startMovementId: string;
    roverId: string;
}
const direction = ["North", "East", "South", "West"]
const degreesBasedOnDirections = [0, 90, 180, 270]

export class Controller {
    public onNewTelemetryCurrificao(roverElement: HTMLImageElement) {
        return function(telemetry: Telemetry) {

            roverElement.animate([
                {
                    top: roverElement.style.top,
                    left: roverElement.style.left,
                },
                {
                    top: `${-(telemetry.position.y * 100)  + (-telemetry.position.y * 2) + 101}px`,
                    left: `${(telemetry.position.x * 100) + (telemetry.position.x * 2) + 1}px`,
                }
            ], {
                duration: 400,
                iterations: 1,
            })
            roverElement.style.top = `${-(telemetry.position.y * 100)  + (-telemetry.position.y * 2) + 101}px`
            roverElement.style.left = `${(telemetry.position.x * 100) + (telemetry.position.x * 2) + 1}px`
            roverElement.style.transform = `rotate(${degreesBasedOnDirections[direction.indexOf(telemetry.direction.toString())]}deg)`


            TelemetryComponent(telemetry)
        }
    }

    public extractCommandsFrom(commandSequence: string): Command[] {
        return commandSequence.split('').map(movementStep => {
            switch (movementStep) {
                case 'F': return Command.Forward
                case 'L': return Command.Left
                case 'R': return Command.Right
                default: throw new Error("Unexpected sequence input")
            }
        })
    }

    public subscribeToEvents(aDocument: Document, { movementCommandsInputId, worldId, startMovementId, roverId }: SubscribeInput): void {
        const movementCommandsInput = aDocument.getElementById(movementCommandsInputId) as HTMLInputElement
        if (movementCommandsInput == null) {
            console.log(`Wrong id for widgets: ${movementCommandsInputId}`)
        }
        const world = aDocument.getElementById(worldId) as HTMLDivElement
        if (world == null) {
            console.log(`Wrong id for widgets: ${worldId}`)
        }
        const startMovementButton = aDocument.getElementById(startMovementId) as HTMLButtonElement
        if (startMovementButton == null) {
            console.log(`Wrong id for widgets: ${startMovementId}`)
        }

        startMovementButton.onclick = async () => {
            console.log('Button apply clicked')
            const worldElement = aDocument.getElementById(worldId) as HTMLDivElement
            drawWorldComponent(worldElement)
            const roverElement = aDocument.getElementById(roverId) as HTMLImageElement
            const commands = this.extractCommandsFrom(movementCommandsInput.value);
            const switchBoard = new Switchboard(
                commands,
                this.onNewTelemetryCurrificao(roverElement))
                // this.onNewTelemetryCurrificao([], this.updateTelemetryInfoCurrificao(worldElement)))
            await switchBoard.execute()
        }
    }
}

function TelemetryComponent(telemetry: Telemetry) {
    return `{ ${telemetry.state.toString()} - ${telemetry.direction.toString()} - Position(x: ${telemetry.position.x}, y: ${telemetry.position.y}) }`
}

const drawWorldComponent = (worldElement: HTMLDivElement): void => {
    worldElement.innerHTML = `
        <img id="rover" src="../view/rover.png" />
        <div class="world-row">
            <div class="world-field">
            </div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
        </div>
        <div class="world-row">
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
        </div>
        <div class="world-row">
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
        </div>
        <div class="world-row">
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
        </div>
        <div class="world-row">
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
            <div class="world-field"></div>
        </div>
    `
}
