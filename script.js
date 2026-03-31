document.getElementById('data-form').addEventListener('submit', function(e) {
    // If you want to handle the submission via AJAX (without page reload):
    // e.preventDefault(); 
    
    const responseMsg = document.getElementById('response-msg');
    responseMsg.style.color = "green";
    responseMsg.innerHTML = "Thank you! Your data is being sent.";
    
    // The form will now proceed to send the data to the 'action' URL in the HTML.
});
