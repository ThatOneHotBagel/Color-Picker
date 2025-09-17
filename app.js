document.addEventListener('DOMContentLoaded', function(){


function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;

}
document.querySelectorAll('.cell').forEach(cell => {
    const color = randomColor();
    cell.style.backgroundColor = color;
    cell.textContent = color;
  });
})