scene("game", () => {
    // Paste all your player, guard, digging, pipe-crafting, and stress meter code here!
    add([
        text("Level 1 — Press ESC for Menu", { size: 28 }),
        pos(center()),
        anchor("center"),
    ]);

    onKeyPress("escape", () => go("menu"));
});

// Start the game on the menu scene (must be at the bottom of the last loaded file)
go("menu");
