// ShapicMorph ///////////////////////////////////////////////////
// ShapicMorph inherits from Morph:

class ShapicMorph extends Morph {
    // ShapicMorph instance creation:
    constructor() {
        super();

        this.color = WHITE;
    }

    // ShapicMorph world interaction:
    openIn(world) {
        world.add(this);

        this.reactToWorldResize(world.bounds);
    }

    reactToWorldResize(rect) {
        this.setPosition(rect.origin);
        this.setExtent(rect.extent());
    }

    // ShapicMorph menu:
    userMenu() {
        let menu = new MenuMorph(this, "Shapic");
        let world = this.world();

        menu.addItem("background color...", () => {
            this.pickColor(
                menu.title + localize('\ncolor:'),
                this.setColor,
                this,
                this.color
            );
        }, "change background color of this project...");


        menu.addLine();

        if (!world.isDevMode) {
            menu.addItem("switch to dev mode", () => world.isDevMode = true,
                "switches to morphic dev mode, for debugging", new Color(200, 0, 0));
        } else if (world.isDevMode) {
            menu.addItem("switch to user mode", () => world.isDevMode = false,
                "switches back to normal morphic", new Color(0, 200, 0));
        }

        menu.addItem("about Shapic...", "about");


        return menu;
    }

    // ShapicMorph about screen
    about() {
        this.inform(
`Shapic - Play around with shapes!
Made using Morphic
By codingisfun2831t`);
    }
}





