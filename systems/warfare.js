/**
 * Nexus Command - Warfare System
 * Handles combat logic, unit movement, and territory control.
 */
export class WarfareSystem {
    constructor(game) {
        this.game = game;
    }

    calculateCombat(attacker, defender) {
        // Simple combat logic: strength = units * stability factor
        const attackerStrength = (attacker.military.army * 1.2 + attacker.military.airforce * 0.8) * (attacker.politics.stability / 100);
        const defenderStrength = (defender.military.army * 1.5 + defender.military.airforce * 0.5) * (defender.politics.stability / 100);

        const outcome = attackerStrength - defenderStrength;
        
        if (outcome > 0) {
            // Attacker wins
            defender.military.army -= attackerStrength * 0.1;
            attacker.military.army -= defenderStrength * 0.05;
            return { winner: attacker, loser: defender, damage: outcome };
        } else {
            // Defender wins
            attacker.military.army -= defenderStrength * 0.1;
            defender.military.army -= attackerStrength * 0.05;
            return { winner: defender, loser: attacker, damage: Math.abs(outcome) };
        }
    }

    launchCyberAttack(attacker, target) {
        const successChance = (attacker.economy.resources.rare_earth / 100) * (Math.random());
        if (successChance > 0.5) {
            target.politics.stability -= 5;
            return true;
        }
        return false;
    }
}
