/**
 * ==========================================================
 * Animation Engine
 * ----------------------------------------------------------
 * Central requestAnimationFrame loop.
 * Every animated object registers an update function.
 * ==========================================================
 */

class AnimationEngine {

    constructor() {

        this.callbacks = new Set();

        this.running = false;
        

        this.lastTime = 0;

        this.deltaTime = 0;

        this.fps = 60;

        this.waitingForNextClick = false;

    }

    /**
     * Start engine
     */
    start() {

        if (this.running) return;

        this.running = true;

        requestAnimationFrame(this.loop.bind(this));

    }

    /**
     * Stop engine
     */
    stop() {

        this.running = false;

    }

    /**
     * Main Loop
     */
    loop(time) {

        if (!this.running) return;

        this.deltaTime = (time - this.lastTime) / 1000;

        this.lastTime = time;

        this.fps = Math.round(1 / Math.max(this.deltaTime, 0.0001));

        this.callbacks.forEach(callback => {

            callback(this.deltaTime);

        });

        requestAnimationFrame(this.loop.bind(this));

    }

    /**
     * Register update callback
     */
    add(callback) {

        this.callbacks.add(callback);

    }

    /**
     * Remove callback
     */
    remove(callback) {

        this.callbacks.delete(callback);

    }

}

export const Animation = new AnimationEngine();