import {Controller} from "./controller";

export class App {
    public initialize(aDocument: Document): void {
        const controller = new Controller()
        controller.subscribeToEvents(
            aDocument, {
                movementCommandsInputId: 'movement-commands',
                worldId: 'world',
                startMovementId: 'start-movement',
                roverId: 'rover',
            })
    }
}