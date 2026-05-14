/**
 * Nexus Command - HUD System
 * Manages top bar and general game status display.
 */
export class HUD {
    constructor(game) {
        this.game = game;
        this.elements = {
            date: document.getElementById('date-display'),
            budget: document.getElementById('budget-val'),
            oil: document.getElementById('oil-val'),
            steel: document.getElementById('steel-val'),
            speed: document.getElementById('speed-val')
        };
    }

    update() {
        const player = this.game.getPlayerNation();
        if (!player) return;

        if (this.elements.date) this.elements.date.innerText = this.game.getFormattedDate();
        if (this.elements.budget) this.elements.budget.innerText = `$${Math.floor(player.economy.budget)}`;
        if (this.elements.oil) this.elements.oil.innerText = Math.floor(player.economy.resources.oil);
        if (this.elements.steel) this.elements.steel.innerText = Math.floor(player.economy.resources.steel);
        if (this.elements.speed) this.elements.speed.innerText = `${this.game.simulationSpeed}x`;
    }
}
