/**
 * @jest-environment jsdom
 */

import { App } from '../src/app';

describe('Mars Rover Kata UI', () => {
  it('should initialize', () => {
    createVirtualDom();

    const app = new App();
    app.initialize(document)

    expect(app).not.toBeNull();
  });

  function createVirtualDom() {
    document.body.innerHTML = '<div id="main"></div>'
    const main = document.getElementById("main")
    const input = document.createElement("input")
    input.setAttribute("id", "movement-commands")
    main?.appendChild(input)
    const applyButton = document.createElement("button")
    applyButton.setAttribute("id", "start-movement")
    main?.appendChild(applyButton)
    const editor = document.createElement("div")
    editor.setAttribute("id", "world")
    main?.appendChild(editor)
  }

});
