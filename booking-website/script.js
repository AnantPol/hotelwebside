document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const date = document.getElementById('date').value;
            
            if (name && email && date) {
                // Simple validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address.');
                    return;
                }
                
                // Show confirmation
                document.getElementById('confirmation').style.display = 'block';
                bookingForm.style.display = 'none';
                
                // Log the booking (in a real app, this would send to server)
                console.log('Booking submitted:', { name, email, date });
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
});
