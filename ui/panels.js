/**
 * Nexus Command - UI Panels
 * Manages detailed information windows.
 */
export class Panels {
    constructor(game) {
        this.game = game;
    }

    showNationInfo(nation) {
        const panel = document.getElementById('nation-panel');
        panel.innerHTML = `
            <h3>${nation.name}</h3>
            <p>Ideology: ${nation.politics.ideology}</p>
            <hr>
            <p>Army: ${Math.floor(nation.military.army)} units</p>
            <p>Stability: ${Math.floor(nation.politics.stability)}%</p>
            <p>Public Opinion: ${Math.floor(nation.politics.public_opinion)}%</p>
            <div style="margin-top: 20px;">
                <button class="btn" onclick="game.declareWar('${nation.id}')">Declare War</button>
                <button class="btn" onclick="game.sendAid('${nation.id}')">Send Economic Aid</button>
            </div>
        `;
    }
}
