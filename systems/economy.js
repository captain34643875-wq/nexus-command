/**
 * Nexus Command - Economy System
 * Handles GDP growth, budget allocation, and resource trading.
 */
export class EconomySystem {
    constructor(game) {
        this.game = game;
    }

    update(nation, deltaTime) {
        // Basic GDP growth based on stability and resources
        const growthRate = 0.01 * (nation.politics.stability / 100);
        nation.economy.gdp += nation.economy.gdp * growthRate * deltaTime;

        // Generate budget from GDP
        const taxRate = 0.15;
        nation.economy.budget += (nation.economy.gdp * taxRate) * deltaTime;

        // Resource consumption by military
        const militaryMaintenance = (nation.military.army + nation.military.navy + nation.military.airforce) * 0.1;
        nation.economy.budget -= militaryMaintenance * deltaTime;
        
        // Ensure budget doesn't go below zero (debt system could be added here)
        if (nation.economy.budget < 0) {
            nation.politics.stability -= 0.1 * deltaTime;
        }
    }

    trade(buyer, seller, resourceType, amount) {
        const price = this.game.data.resources[resourceType].base_price * amount;
        if (buyer.economy.budget >= price && seller.economy.resources[resourceType] >= amount) {
            buyer.economy.budget -= price;
            seller.economy.budget += price;
            buyer.economy.resources[resourceType] += amount;
            seller.economy.resources[resourceType] -= amount;
            return true;
        }
        return false;
    }
}
