$(document).ready(function () {
  console.log("jQuery is ready!");

  $("#hideBtn").click(function () {
    $("#myParagraph").hide(500);
  });
  $("#showBtn").click(function () {
    $("#myParagraph").show(500);
  });
  $("#toggleBtn").click(function () {
    $("#myParagraph").toggle(500);
  });



  $("#fadeInBtn").click(function () {
    $("#myImage").fadeIn(500);
  });
  $("#fadeOutBtn").click(function () {
    $("#myImage").fadeOut(500);
  });
  $("#fadeToggleBtn").click(function () {
    $("#myImage").fadeToggle(500);
  });



  
  $("#slideToggleBtn").click(function () {
    $("#panel").slideToggle(900);
  });
});
