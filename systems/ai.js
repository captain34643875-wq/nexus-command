/**
 * Nexus Command - AI System
 * Autonomous decision making for non-player nations.
 */
export class AISystem {
    constructor(game) {
        this.game = game;
    }

    processNation(nation) {
        if (nation.id === this.game.playerNationId) return;

        // 1. Economic Management
        if (nation.economy.budget > 1000) {
            // Invest in military if budget is high
            nation.military.army += 5;
            nation.economy.budget -= 500;
        }

        // 2. Diplomatic Decisions
        this.game.nations.forEach(other => {
            if (other.id === nation.id) return;

            const relation = this.game.systems.diplomacy.getRelation(nation, other);
            
            if (relation < -80 && nation.military.army > other.military.army * 1.5) {
                // Potential for war
                if (Math.random() < 0.01) {
                    this.game.systems.diplomacy.declareWar(nation, other);
                }
            } else if (relation > 20 && relation < 50) {
                // Improve relations
                if (Math.random() < 0.05) {
                    this.game.systems.diplomacy.updateRelation(nation, other, 5);
                }
            }
        });

        // 3. Resource Trading
        if (nation.economy.resources.oil < 20) {
            // Look for oil
            const seller = this.game.nations.find(n => n.economy.resources.oil > 100);
            if (seller) {
                this.game.systems.economy.trade(nation, seller, 'oil', 10);
            }
        }
    }
}
