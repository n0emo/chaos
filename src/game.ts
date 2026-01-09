import { Game, type GameState } from "./src/Game"

let game = new Game();

export const config = {
    title: "Excuse me, What?",
}

export function load() {
    game.load();
}

export function update() {
    game.update();
}

export function draw() {
    game.draw();
}

export function preReload(): GameState {
    return game.serialize();
}

export function postReload(state: GameState) {
    game.deserialize(state);
}
