function populateProfile() {
    $('#name').text('Melkicedeck');
    $('#major').text('Cybersecurity');
    $('#year').text('Junior');
    $('#location').html('<em>Haiti</em>');
}

$(document).ready(function() {
    populateProfile();
});

console.log(typeof $); 