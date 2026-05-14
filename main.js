/**
 * Nexus Command - Main Entry Point
 */
import { EconomySystem } from './systems/economy.js';
import { WarfareSystem } from './systems/warfare.js';
import { DiplomacySystem } from './systems/diplomacy.js';
import { AISystem } from './systems/ai.js';
import { LogisticsSystem } from './systems/logistics.js';
import { PoliticsSystem } from './systems/politics.js';
import { HUD } from './ui/hud.js';
import { Panels } from './ui/panels.js';

class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.nations = [];
        this.playerNationId = 'USA';
        this.simulationSpeed = 1;
        this.isPaused = false;
        this.gameDate = new Date(2026, 4, 14);
        
        this.systems = {
            economy: new EconomySystem(this),
            warfare: new WarfareSystem(this),
            diplomacy: new DiplomacySystem(this),
            ai: new AISystem(this),
            logistics: new LogisticsSystem(this),
            politics: new PoliticsSystem(this)
        };

        this.ui = {
            hud: null,
            panels: new Panels(this)
        };

        this.init();
    }

    async init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());

        // Load data
        const response = await fetch('./data/nations.json');
        this.nations = await response.json();

        // Initialize UI
        this.ui.hud = new HUD(this);
        
        // Setup Controls
        document.getElementById('pause-btn').addEventListener('click', () => {
            this.isPaused = !this.isPaused;
        });
        document.getElementById('speed-btn').addEventListener('click', () => {
            this.simulationSpeed = (this.simulationSpeed % 5) + 1;
        });

        this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));

        // Start Loop
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
        
        this.logEvent("Nexus Command Systems Online. Welcome, Commander.");
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    handleCanvasClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Simple proximity check for nation selection
        const selected = this.nations.find(n => {
            const dist = Math.sqrt((n.coordinates.x - x)**2 + (n.coordinates.y - y)**2);
            return dist < 50;
        });

        if (selected) {
            this.ui.panels.showNationInfo(selected);
        }
    }

    loop(currentTime) {
        const deltaTime = (currentTime - this.lastTime) / 1000 * this.simulationSpeed;
        this.lastTime = currentTime;

        if (!this.isPaused) {
            this.update(deltaTime);
        }
        
        this.render();
        requestAnimationFrame((t) => this.loop(t));
    }

    update(deltaTime) {
        // Update Game Date
        this.gameDate.setMinutes(this.gameDate.getMinutes() + deltaTime * 60);

        this.nations.forEach(nation => {
            this.systems.economy.update(nation, deltaTime);
            this.systems.logistics.update(nation, deltaTime);
            this.systems.politics.update(nation, deltaTime);
            this.systems.ai.processNation(nation);
        });

        this.ui.hud.update();
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Render Background (Grid)
        this.renderGrid();

        // Render Nations
        this.nations.forEach(nation => {
            this.ctx.fillStyle = nation.color;
            this.ctx.beginPath();
            this.ctx.arc(nation.coordinates.x, nation.coordinates.y, 40, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.strokeStyle = '#fff';
            this.ctx.stroke();

            this.ctx.fillStyle = '#fff';
            this.ctx.font = '12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(nation.name, nation.coordinates.x, nation.coordinates.y + 60);
        });
    }

    renderGrid() {
        this.ctx.strokeStyle = '#1a1d23';
        this.ctx.lineWidth = 1;
        for (let x = 0; x < this.canvas.width; x += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        for (let y = 0; y < this.canvas.height; y += 50) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
    }

    getPlayerNation() {
        return this.nations.find(n => n.id === this.playerNationId);
    }

    getFormattedDate() {
        return this.gameDate.toISOString().split('T')[0];
    }

    logEvent(message) {
        const news = document.getElementById('news-content');
        const entry = document.createElement('div');
        entry.style.marginBottom = '5px';
        entry.innerText = `[${this.getFormattedDate()}] ${message}`;
        news.prepend(entry);
    }

    // Placeholder for global scope access
    declareWar(id) {
        const target = this.nations.find(n => n.id === id);
        this.systems.diplomacy.declareWar(this.getPlayerNation(), target);
    }
}

// Initialize game
window.game = new Game();
