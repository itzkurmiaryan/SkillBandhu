// === Booking Form ===
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  alert("✅ Worker booked successfully!");
  e.target.reset();
});
// Booking form saving (put this in script.js or in index.html)
document.getElementById('bookingForm')?.addEventListener('submit', function(e) {
  e.preventDefault();

  const villageInput = this.querySelector('input[type="text"]');
  const serviceSelect = this.querySelector('select');

  const village = villageInput.value.trim();
  const service = serviceSelect.value;

  if (!village || !service) {
    alert('Please enter village and select service.');
    return;
  }

  // read bookings, append new one
  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  const newBooking = {
    id: Date.now(),
    village,
    service,
    createdAt: Date.now(),
    assignedTo: null // worker id when assigned by admin
  };
  bookings.push(newBooking);
  localStorage.setItem('bookings', JSON.stringify(bookings));

  alert('✅ Booking saved. Admin will assign a worker.');
  this.reset();
});

// === Worker Registration ===
document.getElementById('workerForm')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim().toLowerCase();
  const phone = document.getElementById('phone').value.trim();
  const skill = document.getElementById('skill').value.trim();
  const village = document.getElementById('village').value.trim();
  const password = document.getElementById('password').value;

  if (!name || !email || !phone || !skill || !village || !password) {
    alert("⚠️ Please fill all fields.");
    return;
  }

  if (!email.endsWith("@gmail.com")) {
    alert("⚠️ Please enter a valid Gmail address.");
    return;
  }

  const workers = JSON.parse(localStorage.getItem("workers")) || [];

  const alreadyExists = workers.some(w => w.email === email || w.phone === phone);
  if (alreadyExists) {
    alert("⚠️ Email or phone already registered. Please login.");
    return;
  }

  const newWorker = {
    id: Date.now(),
    name,
    email,
    phone,
    skill,
    village,
    password,
    status: "Pending"
  };

  workers.push(newWorker);
  localStorage.setItem("workers", JSON.stringify(workers));
  localStorage.setItem("loggedInWorker", JSON.stringify(newWorker));

  document.getElementById('registrationMessage').textContent = "✅ Registration successful! Redirecting...";
  e.target.reset();

  setTimeout(() => {
    window.location.href = "profile.html";
  }, 2000);
});

// === Worker Login ===
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const input = document.getElementById("emailOrPhone").value.trim().toLowerCase();
  const password = document.getElementById("password").value;

  const workers = JSON.parse(localStorage.getItem("workers")) || [];

  const worker = workers.find(w =>
    (w.email === input || w.phone === input) && w.password === password
  );

  if (!worker) {
    document.getElementById('loginMessage').textContent = "❌ Invalid credentials or user not found.";
    return;
  }

  localStorage.setItem("loggedInWorker", JSON.stringify(worker));
  alert("✅ Login successful!");
  window.location.href = "profile.html";
});
