/**
 * Nexus Command - Logistics System
 * Handles supply lines and fuel consumption.
 */
export class LogisticsSystem {
    constructor(game) {
        this.game = game;
    }

    update(nation, deltaTime) {
        // Fuel consumption based on military size
        const fuelUsage = (nation.military.army * 0.05 + nation.military.airforce * 0.1) * deltaTime;
        nation.economy.resources.oil -= fuelUsage;

        if (nation.economy.resources.oil < 0) {
            nation.economy.resources.oil = 0;
            // Penalty for no fuel
            nation.military.army *= (1 - 0.01 * deltaTime);
        }
    }
}
