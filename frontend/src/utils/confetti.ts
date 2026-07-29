import confetti from 'canvas-confetti';

export function triggerCompletionConfetti() {
  // Fire multiple bursts of colorful celebration confetti
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  const interval: any = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);

    // Left side burst
    confetti({
      ...defaults,
      particleCount,
      origin: { x: Math.random() * 0.4 + 0.1, y: Math.random() - 0.2 },
      colors: ['#14b8a6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'],
    });

    // Right side burst
    confetti({
      ...defaults,
      particleCount,
      origin: { x: Math.random() * 0.4 + 0.5, y: Math.random() - 0.2 },
      colors: ['#14b8a6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'],
    });
  }, 250);
}
