/**
 * UrbanPulse Synthetic Sound Interface
 * Zero-dependency Web Audio API integration for immediate HUD feedback.
 */

const playSyntheticSound = (freq, type, duration, vol) => {
  if (typeof window === 'undefined') return;
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);
    
    gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (error) {
    console.log("Audio gracefully skipped");
  }
};

// Tactical UI hover
export const playHoverSound = () => playSyntheticSound(900, 'sine', 0.05, 0.008);

// Firm action execution
export const playClickSound = () => playSyntheticSound(200, 'triangle', 0.06, 0.03);

// Alert/Crisis warning sound
export const playAlertSound = () => {
    playSyntheticSound(600, 'sawtooth', 0.2, 0.04);
    setTimeout(() => playSyntheticSound(600, 'sawtooth', 0.4, 0.04), 250);
};
