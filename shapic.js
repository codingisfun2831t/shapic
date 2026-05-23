// Serialization helpers

Color.prototype.toJson = function() {
    return [this.r, this.g, this.b, this.a]
};

Color.fromJson = function(obj) {
    return new Color(...obj);
}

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

        menu.addItem("export...", "export", "export this project to a file")
        menu.addItem("import...", "import", "import a project from a file.");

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


    // ShapicMorph saving/loading:

    toJson() {
        return {
            background: this.color?.toJson?.() ?? null
        };
    }

    loadFromJson(obj = {}) {
        if (obj.background) {
            this.setColor(Color.fromJson(obj.background));
        }
    }

    serialize() {
        return JSON.stringify(this.toJson());
    }

    deserialize(json) {
        this.loadFromJson(JSON.parse(json));
    }

    export() {
        const json = this.serialize();
        const blob = new Blob([json], {
            type: "application/json"
        });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "project.json";

        document.body.appendChild(a);
        a.click();

        document.body.removeChild(a);

        URL.revokeObjectURL(url);
    }

    import() {
        const input = document.createElement("input");

        input.type = "file";
        input.accept = ".json,application/json";

        input.addEventListener("change", async () => {
            const file = input.files[0];
            if (!file) return;

            try {
                const text = await file.text();
                this.deserialize(text);

                this.inform("JSON loaded");
            } catch (err) {
                this.inform("Failed to load JSON:\n" + err);
            }
        });

        input.click();
    }

    droppedText(text, name, type) {
        if (type != "application/json") {
            this.inform("Invalid dropped data");
        }

        try {
            this.deserialize(text);

            this.inform(name.split(".")[0] + " loaded");
        } catch (e) {
            this.inform("Failed to load:\n" + e);
        }
    }
}