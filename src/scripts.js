// API Gateway endpoint
var API_ENDPOINT = "https://o7frb6k1ya.execute-api.eu-west-1.amazonaws.com/prod";

// AJAX POST request to save student data
document.getElementById("savestudent").onclick = function() {

    var inputData = {
        "studentid": $('#studentid').val(),
        "name": $('#name').val(),
        "class": $('#class').val(),
        "age": $('#age').val()
    };

    $.ajax({
        url: API_ENDPOINT,
        type: 'POST',
        data: JSON.stringify(inputData),
        contentType: 'application/json; charset=utf-8',

        success: function(response) {
            document.getElementById("studentSaved").innerHTML =
                "Student Data Saved!";

            // Clear input fields
            $('#studentid').val('');
            $('#name').val('');
            $('#class').val('');
            $('#age').val('');
        },

        error: function(xhr) {
            console.error("POST Error:", xhr.responseText);
            alert("Error saving student data.");
        }
    });
};


// AJAX GET request to retrieve all students
document.getElementById("getstudents").onclick = function() {

    $.ajax({
        url: API_ENDPOINT,
        type: 'GET',
        contentType: 'application/json; charset=utf-8',

        success: function(response) {

            // Extract student data from Lambda response
            var students = JSON.parse(response.body);

            // Remove old student records
            $('#studentTable tbody tr').remove();

            // Display student records
            jQuery.each(students, function(i, data) {

                $("#studentTable tbody").append(
                    "<tr>" +
                    "<td>" + data.studentid + "</td>" +
                    "<td>" + data.name + "</td>" +
                    "<td>" + data.class + "</td>" +
                    "<td>" + data.age + "</td>" +
                    "</tr>"
                );

            });

        },

        error: function(xhr) {
            console.error("GET Error:", xhr.responseText);
            alert("Error retrieving student data.");
        }
    });
};