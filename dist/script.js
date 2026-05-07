const form = document.querySelector('.login-form');
const backBtn = document.getElementById('back-btn');
const grantedMsg = document.getElementById('granted-msg');

// 1. IP Capture
async function getIntel() {
  try {
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    document.getElementById('user-ip').textContent = data.ip;
    document.getElementById('captured-data').innerText = "IP: " + data.ip;
  } catch (e) {
    document.getElementById('user-ip').textContent = "PROXY_ACTIVE";
  }
}
getIntel();

// 2. Secret 'A' Key for Admin
window.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'a') {
    const p = document.getElementById('admin-panel');
    if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none';
  }
});

// 3. Login Button Logic
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Hide the form, SHOW the back button and granted message
    form.style.display = 'none';
    backBtn.style.display = 'block';
    grantedMsg.style.display = 'block';

    setTimeout(() => {
      window.open("https://gemini.google.com", "_blank");
    }, 2000);
  });
}

// 4. Back Button Logic (No refresh needed!)
if (backBtn) {
  backBtn.addEventListener('click', () => {
    // Show the form again, HIDE the back button and granted message
    form.style.display = 'block';
    backBtn.style.display = 'none';
    grantedMsg.style.display = 'none';
    
    // Clear out the passwords you typed in
    form.reset();
  });
}