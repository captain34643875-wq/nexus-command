/**
 * Nexus Command - Diplomacy System
 * Handles relations, alliances, and war declarations.
 */
export class DiplomacySystem {
    constructor(game) {
        this.game = game;
        this.relations = {}; // Key: "NationA-NationB", Value: score (-100 to 100)
    }

    getRelation(nationA, nationB) {
        const key = [nationA.id, nationB.id].sort().join('-');
        return this.relations[key] || 0;
    }

    updateRelation(nationA, nationB, change) {
        const key = [nationA.id, nationB.id].sort().join('-');
        if (!this.relations[key]) this.relations[key] = 0;
        this.relations[key] = Math.max(-100, Math.min(100, this.relations[key] + change));
    }

    declareWar(aggressor, target) {
        this.updateRelation(aggressor, target, -100);
        // Log world event
        this.game.logEvent(`${aggressor.name} has declared war on ${target.name}!`);
    }

    proposeAlliance(proposer, target) {
        const relation = this.getRelation(proposer, target);
        if (relation > 50 && Math.random() > 0.3) {
            this.updateRelation(proposer, target, 30);
            return true;
        }
        return false;
    }
}
