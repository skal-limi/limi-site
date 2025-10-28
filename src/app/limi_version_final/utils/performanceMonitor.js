// Performance monitoring utility for 60+ FPS tracking
class PerformanceMonitor {
  constructor() {
    this.frames = [];
    this.lastTime = performance.now();
    this.fps = 0;
    this.isMonitoring = false;
  }

  start() {
    this.isMonitoring = true;
    this.monitor();
  }

  stop() {
    this.isMonitoring = false;
  }

  monitor() {
    if (!this.isMonitoring) return;

    const now = performance.now();
    const delta = now - this.lastTime;
    this.lastTime = now;

    // Keep last 60 frames for accurate FPS calculation
    this.frames.push(delta);
    if (this.frames.length > 60) {
      this.frames.shift();
    }

    // Calculate FPS
    const avgDelta = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.fps = Math.round(1000 / avgDelta);

    // Log performance warnings
    if (this.fps < 55 && this.frames.length >= 30) {
      console.warn(`Performance warning: FPS dropped to ${this.fps}`);
    }

    requestAnimationFrame(() => this.monitor());
  }

  getFPS() {
    return this.fps;
  }

  // Display FPS counter (for development)
  showFPSCounter() {
    if (typeof window === 'undefined') return;

    let counter = document.getElementById('fps-counter');
    if (!counter) {
      counter = document.createElement('div');
      counter.id = 'fps-counter';
      counter.style.cssText = `
        position: fixed;
        top: 10px;
        right: 10px;
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-family: monospace;
        font-size: 14px;
        z-index: 9999;
        pointer-events: none;
      `;
      document.body.appendChild(counter);
    }

    const updateCounter = () => {
      if (counter && this.isMonitoring) {
        const color = this.fps >= 60 ? '#00ff00' : this.fps >= 45 ? '#ffff00' : '#ff0000';
        counter.innerHTML = `FPS: <span style="color: ${color}">${this.fps}</span>`;
        requestAnimationFrame(updateCounter);
      }
    };
    updateCounter();
  }
}

export default PerformanceMonitor;
