import Color from "muen:Color";
import graphics from "muen:graphics";
import screen from "muen:screen";
import Rectangle from "muen:Rectangle";
import Texture from "muen:Texture";
import Vector2 from "muen:Vector2";
import mouse from "muen:mouse";


const WHITE = Color.fromHex("#ffffff");

export type State =
    | "menu"
    | "game"
    | "pause"
    | "win"
    | "over"

export class Game {
    state: State
    menuTexture: Texture
    pressToStartTexture: Texture

    constructor() {
        this.state = "menu"
        this.menuTexture = null!;
        this.pressToStartTexture = null!;
    }

    load() {
        this.menuTexture = new Texture("assets/sprites/menu.png");
        this.pressToStartTexture = new Texture("assets/sprites/press-enter-to-start.png");
    }

    update() {
        switch (this.state) {
            case "menu":
                if (mouse.isButtonPressed("left")) {
                    this.state = "game";
                }
                break;
            case "game":
                break;
            case "pause":
                break;
            case "win":
                break;
            case "over":
                break;
        }
    }

    draw() {
        switch (this.state) {
            case "menu":
                graphics.texturePro(
                    this.menuTexture,
                    this.menuTexture.source,
                    new Rectangle(0, 0, screen.width, screen.height),
                    Vector2.zero(),
                    0,
                    WHITE
                )

                const textPosY = Math.sin(screen.time * Math.PI * 0.5) * 20 + 100
                graphics.texture(this.pressToStartTexture, 100, textPosY, WHITE)
                break;
            case "game":
                break;
            case "pause":
                break;
            case "win":
                break;
            case "over":
                break;
        }
    }

    serialize(): GameState {
        const state: GameState = {
            state: this.state
        };
        return state;
    }

    deserialize(state: GameState) {
        this.state = state.state;
    }
}

export interface GameState {
    state: State
}
