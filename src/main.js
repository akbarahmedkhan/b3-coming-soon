import './style.css'

const targetDate = new Date('March 1, 2026 00:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById('days').innerText = String(days).padStart(2, '0');
  document.getElementById('hours').innerText = String(hours).padStart(2, '0');
  document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
  document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');

  if (distance < 0) {
    clearInterval(timerInterval);
    document.getElementById('countdown').innerHTML = "<h1>LAUNCHED</h1>";
  }
}

const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Form Handling
const subscribeForm = document.getElementById('subscribe-form');
subscribeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = subscribeForm.querySelector('input').value;
  
  // Visual feedback
  const button = subscribeForm.querySelector('button');
  const originalText = button.innerText;
  button.innerText = 'THANKS!';
  button.style.backgroundColor = '#ffffff';
  button.style.color = '#0a0a0a';
  
  setTimeout(() => {
    button.innerText = originalText;
    button.style.backgroundColor = '';
    button.style.color = '';
    subscribeForm.reset();
  }, 3000);
  
  console.log(`Subscribed: ${email}`);
});
