    // JavaScript code for form validation
	// Prevent form from submitting
var input = document.getElementById('inputField');

document.getElementById('myForm').addEventListener('submit', function(event) {
    if (input.value === '') {
        alert('Input is required!');
        event.preventDefault();
    }});
      // Retrieve the input field value
document.getElementById('inputField').addEventListener('change', function() {
      // Regular expression pattern for alphanumeric input
    let regex = /^[a-zA-Z0-9]*$/;
      // Check if the input value matches the pattern
    if (!regex.test(input.value)) {
        alert('Invalid Input');
    } else {
        alert('Valid Input');
    }});
        // Valid input: display confirmation and submit the form

        // Invalid input: display error message
