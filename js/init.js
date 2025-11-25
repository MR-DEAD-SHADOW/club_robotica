//Hook up the tweet display

$(document).ready(function() {

    $(".countdown").countdown({
            date: "03 DECEMBER 2025 1:00:00",
            format: "on"
        },

        function() {
            // callback function
        });

});