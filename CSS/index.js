$(document).ready(function () {
  $("#close").hide();
  $("#menu").on("click", function () {
    // Create overlay if it doesn't exist
    $("nav,nav a").show();
    $("#menu").hide();
    $("#close").show();
  });
  // Close overlay when close button is clicked
  $("#close").on("click", function () {
    $("nav a, nav .btn").hide();
    $("#menu").show();
    $("#close").hide();
    $("nav").css("display", "none");
  });
});
