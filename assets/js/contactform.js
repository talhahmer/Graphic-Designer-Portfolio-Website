document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("text-area").value;

    var xhr = new XMLHttpRequest();
    var url = "assets/php/send-email.php";
    xhr.open("POST", url, true);
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4 && xhr.status === 200) {
            alert(xhr.responseText);
        }
    };
    var data = "name=" + encodeURIComponent(name) + "&email=" + encodeURIComponent(email) +
               "&subject=" + encodeURIComponent(subject) + "&message=" + encodeURIComponent(message);
    xhr.send(data);
});
