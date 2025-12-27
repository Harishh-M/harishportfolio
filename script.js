// Create bubbles wherever the cursor moves
document.addEventListener('mousemove', (e) => {
    // Create a new bubble
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    
    // Set the bubble's position to the cursor's position
    bubble.style.left = e.clientX + 'px';
    bubble.style.top = e.clientY + 'px';
    
    // Randomize the bubble size for a more natural effect
    const size = Math.random() * 10 + 8; // Random size between 8px and 18px
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    
    // Add the bubble to the page
    document.body.appendChild(bubble);
    
    // Remove the bubble after its animation ends
    bubble.addEventListener('animationend', () => {
        bubble.remove();
    });
});
