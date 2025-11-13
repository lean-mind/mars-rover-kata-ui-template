interface SubscribeInput {
    movementCommandsInputId: string;
    worldId: string;
    startMovementId: string;
    roverId: string;
}

export class Controller {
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

        }
    }
}
