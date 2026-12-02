kaplay({
    width: 1280,
    height: 720,
    background: [24, 20, 37],
    crisp: true,
});

// Load all sprites & sounds here
// loadSprite("town", "town.png");
// loadSprite("guard_walk", "guard_walk.png", { sliceX: 6, anims: { walk: { from: 0, to: 5, loop: true, speed: 8 } } });

scene("menu", () => {
    // Title
    add([
        text("WATER LINE", { size: 72 }),
        pos(center().x, 150),
        anchor("center"),
        color(245, 215, 110),
    ]);

    // Start Button -> jumps to scene("game") inside game.js
    const startBtn = add([
        rect(280, 56, { radius: 6 }),
        pos(center().x, center().y + 20),
        anchor("center"),
        color(45, 52, 70),
        outline(3, rgb(180, 165, 120)),
        area(),
    ]);
    startBtn.add([text("START GAME", { size: 28 }), anchor("center")]);
    startBtn.onClick(() => go("game"));

    // Controls Button
    const ctrlBtn = add([
        rect(280, 56, { radius: 6 }),
        pos(center().x, center().y + 100),
        anchor("center"),
        color(45, 52, 70),
        outline(3, rgb(180, 165, 120)),
        area(),
    ]);
    ctrlBtn.add([text("CONTROLS", { size: 28 }), anchor("center")]);
    ctrlBtn.onClick(() => go("controls"));
});

scene("controls", () => {
    add([text("WASD to Move | E to Dig | ESC to Return", { size: 28 }), pos(center()), anchor("center")]);
    onKeyPress("escape", () => go("menu"));
});
