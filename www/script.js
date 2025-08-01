$(document).ready(function () {
    // submit the form with ID loginForm (our main form)
    $("#loginForm").submit(function (e) {
        e.preventDefault(); // we dont want the form to refresh the page
        // send the post request to our server (this takes the url then appends /login so we can just use /login)
        $.post(
            "/login",
            {
                email: $('input[name="email"]').val(),
                password: $('input[name="password"]').val(),
            }, // grabbed in our server by req.body
            function (data) {
                // call back function run when data's returned
                console.log(data);
                if (data.valid) {
                    window.location.href = "/account.html";
                } else {
                    $("#errormsg").show(); // shows the error message (if login fails)
                    // i was gonna do css class manipulation with jquery,
                    // but it has the .show() class which resets the "display" class
                    // this works well here i guess (and its smaller) :)
                }
            }
        );
    });
});
