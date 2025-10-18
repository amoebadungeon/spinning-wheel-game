// Composable for Spinning Wheel Logic
import { ref, watch, onMounted } from 'vue';

export function useSpinningWheel(props, emit) {
  const rotation = ref(0);
  const isSpinning = ref(false);
  const canvas = ref(null);
  const ctx = ref(null);
  
  /**
   * Initialize canvas context
   */
  const initCanvas = (canvasElement) => {
    canvas.value = canvasElement;
    ctx.value = canvas.value.getContext('2d');
    drawWheel();
  };
  
  /**
   * Draw the wheel with prize segments
   */
  const drawWheel = () => {
    if (!ctx.value) return;
    
    const centerX = props.wheelSize / 2;
    const centerY = props.wheelSize / 2;
    const radius = props.wheelSize / 2 - 10;
    const numSegments = props.prizes.length;
    const anglePerSegment = (2 * Math.PI) / numSegments;
    
    // Clear canvas
    ctx.value.clearRect(0, 0, props.wheelSize, props.wheelSize);
    
    // Draw each segment
    props.prizes.forEach((prize, index) => {
      const startAngle = index * anglePerSegment - Math.PI / 2;
      const endAngle = startAngle + anglePerSegment;
      
      // Draw pie slice
      ctx.value.beginPath();
      ctx.value.moveTo(centerX, centerY);
      ctx.value.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.value.closePath();
      
      // Fill with prize color (gray out if quantity is 0)
      if (prize.quantity === 0) {
        ctx.value.fillStyle = '#cccccc';
      } else {
        ctx.value.fillStyle = prize.color || getRandomColor();
      }
      ctx.value.fill();
      
      // Draw border
      ctx.value.strokeStyle = props.styles.wheelBorderColor || '#333333';
      ctx.value.lineWidth = 2;
      ctx.value.stroke();
      
      // Draw text
      ctx.value.save();
      ctx.value.translate(centerX, centerY);
      ctx.value.rotate(startAngle + anglePerSegment / 2);
      ctx.value.textAlign = 'center';
      
      // Gray out text if prize is unavailable
      if (prize.quantity === 0) {
        ctx.value.fillStyle = '#888888';
      } else {
        ctx.value.fillStyle = prize.textColor || '#000000';
      }
      
      ctx.value.font = 'bold 16px Arial';
      ctx.value.fillText(prize.name, radius / 2, 10);
      
      // Add "SOLD OUT" text if quantity is 0
      if (prize.quantity === 0) {
        ctx.value.font = 'bold 12px Arial';
        ctx.value.fillStyle = '#FF0000';
        ctx.value.fillText('SOLD OUT', radius / 2, 25);
      }
      
      ctx.value.restore();
    });
    
    // Draw outer border
    ctx.value.beginPath();
    ctx.value.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.value.strokeStyle = props.styles.wheelBorderColor || '#333333';
    ctx.value.lineWidth = parseInt(props.styles.wheelBorderWidth) || 10;
    ctx.value.stroke();
  };
  
  /**
   * Select prize based on probability
   */
  const selectPrizeByProbability = () => {
    // Filter available prizes (quantity > 0)
    const availablePrizes = props.prizes.filter(p => p.quantity > 0);
    
    if (availablePrizes.length === 0) {
      return null;
    }
    
    // Calculate total probability
    const totalProbability = availablePrizes.reduce((sum, prize) => sum + prize.probability, 0);
    
    // Random number between 0 and total probability
    let random = Math.random() * totalProbability;
    
    // Select prize based on probability
    for (const prize of availablePrizes) {
      random -= prize.probability;
      if (random <= 0) {
        return prize;
      }
    }
    
    // Fallback to last available prize
    return availablePrizes[availablePrizes.length - 1];
  };
  
  /**
   * Animate wheel rotation
   */
  const animateRotation = (start, end, duration) => {
    return new Promise((resolve) => {
      const startTime = Date.now();
      
      const animate = () => {
        const currentTime = Date.now();
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out cubic)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        rotation.value = start + (end - start) * easeOut;
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          resolve();
        }
      };
      
      animate();
    });
  };
  
  /**
   * Spin the wheel and select a winner
   */
  const spin = async () => {
    if (isSpinning.value) return;
    
    // Select prize by probability
    const winningPrize = selectPrizeByProbability();
    
    if (!winningPrize) {
      emit('no-prizes');
      return;
    }
    
    isSpinning.value = true;
    emit('spin-start');
    
    // Find the index of the winning prize
    const prizeIndex = props.prizes.findIndex(p => p.id === winningPrize.id);
    
    if (prizeIndex === -1) {
      console.error('Prize not found');
      isSpinning.value = false;
      return;
    }
    
    console.log('Selected prize:', winningPrize.name, 'at index:', prizeIndex);
    
    const numSegments = props.prizes.length;
    const degreesPerSegment = 360 / numSegments;
    
    // Calculate middle of winning segment
    const segmentMiddle = (prizeIndex * degreesPerSegment) + (degreesPerSegment / 2);
    
    // Target rotation to align segment with pointer at top
    let targetRotation = 360 - segmentMiddle;
    
    // Normalize current rotation
    const normalizedCurrent = rotation.value % 360;
    
    // Add 5 full spins
    targetRotation += (5 * 360);
    
    // Calculate total rotation from current position
    const totalRotation = rotation.value - normalizedCurrent + targetRotation;
    
    // Add small random variation
    const randomVar = (Math.random() - 0.5) * degreesPerSegment * 0.2;
    const finalRotation = totalRotation + randomVar;
    
    console.log('Rotating to:', finalRotation);
    
    // Animate
    await animateRotation(rotation.value, finalRotation, 4000);
    
    isSpinning.value = false;
    
    // Verify landing
    const finalNorm = finalRotation % 360;
    const pointerAngle = (360 - finalNorm) % 360;
    const landedIndex = Math.floor(pointerAngle / degreesPerSegment) % numSegments;
    
    console.log('Landed on index:', landedIndex, props.prizes[landedIndex].name);
    
    emit('spin-end', winningPrize);
  };
  
  /**
   * Generate random color (fallback)
   */
  const getRandomColor = () => {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
    return colors[Math.floor(Math.random() * colors.length)];
  };
  
  return {
    rotation,
    isSpinning,
    canvas,
    initCanvas,
    drawWheel,
    spin
  };
}