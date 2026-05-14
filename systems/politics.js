/**
 * Nexus Command - Politics System
 * Handles internal stability and public opinion.
 */
export class PoliticsSystem {
    constructor(game) {
        this.game = game;
    }

    update(nation, deltaTime) {
        // Stability recovers slowly if economy is good
        if (nation.economy.budget > 1000) {
            nation.politics.stability = Math.min(100, nation.politics.stability + 0.5 * deltaTime);
        } else if (nation.economy.budget < 0) {
            nation.politics.stability -= 1.0 * deltaTime;
        }

        // Public opinion affected by war and economy
        if (nation.isAtWar) {
            nation.politics.public_opinion -= 0.2 * deltaTime;
        }

        // Handle Rebellions
        if (nation.politics.stability < 30 && Math.random() < 0.01 * deltaTime) {
            this.triggerRebellion(nation);
        }
    }

    triggerRebellion(nation) {
        nation.military.army *= 0.8;
        nation.politics.stability -= 10;
        this.game.logEvent(`Rebellion breaking out in ${nation.name}!`);
    }
}
