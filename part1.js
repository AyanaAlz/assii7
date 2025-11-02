$(document).ready(function () {
  console.log("jQuery is ready!");
  const heading = $("<h3>").addClass("title").text("Part 1: Getting started with jQuery");
  const paragraph = $("<p>").addClass("description").html("<b>This text was created using jQuery!</b>");
  $("#techList").before(heading, paragraph);

  $("#styleBtn").click(function() {
    $("body").css("background-color", "#d8f3dc");
    $(".title").css("color", "blue");
    $(".description").css("color", "green");
    $("#techList li").css({
      "color": "red",
      "font-weight": "bold",
      "font-size": "18px"
    });
  });
});
