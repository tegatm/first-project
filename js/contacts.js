// ============ CONTACTS PAGE LOGIC ============

function initContactsPage() {
  // Highlight today
  const dayMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayMap[new Date().getDay()];
  document.querySelectorAll('.hour-day').forEach(day => {
    if (day.dataset.day === todayKey) day.classList.add('today');
  });
  
  // Booking form
  const form = document.getElementById('booking-form');
  if (form) {
    // Set min date to today
    const dateInput = form.querySelector('input[name="date"]');
    if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
    
    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      
      const booking = {
        id: 'BK-' + Date.now().toString().slice(-6),
        name: data.get('name'),
        phone: data.get('phone'),
        date: data.get('date'),
        time: data.get('time'),
        guests: parseInt(data.get('guests')),
        comment: data.get('comment') || '',
        createdAt: new Date().toISOString(),
        status: 'pending'
      };
      
      const bookings = JSON.parse(localStorage.getItem('nakiri_bookings') || '[]');
      bookings.push(booking);
      localStorage.setItem('nakiri_bookings', JSON.stringify(bookings));
      
      showToast(t('booking.success'));
      form.reset();
    });
  }
}

document.addEventListener('DOMContentLoaded', initContactsPage);
