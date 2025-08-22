document.getElementById("bookingForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let movieName = document.getElementById("movieName").value;
    let seats = parseInt(document.getElementById("seats").value);
    let ticketPrice = 250;
    let total = seats * ticketPrice;

    document.getElementById("result").innerHTML = 
        `<p>Booking Confirmed!</p>
        <p>Movie: <strong>${movieName}</strong></p>
        <p>Seats: <strong>${seats}</strong></p>
        <p>Total Price: <strong>₹${total}</strong></p>`;
});
