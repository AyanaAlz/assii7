$(document).ready(function () {
const box = $("<img>")
  .attr("src", "https://i.pinimg.com/736x/73/1c/78/731c78526e3f67013c64166c4667c3c5.jpg")
  .css({
    width: "150px",
    height: "150px",
    margin: "20px auto",
    position: "relative",
    display: "block",
    borderRadius: "8px",
  });
  const basicBtn = $("<button>").addClass("btn btn-primary m-2").text("Basic Animate");
  const sequenceBtn = $("<button>").addClass("btn btn-success m-2").text("Sequential Animate");
  const combinedBtn = $("<button>").addClass("btn btn-warning m-2").text("Combined Animate");
  const resetBtn = $("<button>").addClass("btn btn-secondary m-2").text("Reset");



  basicBtn.click(() => {
    box.animate({ left: "+=200px", width: "200px", height: "200px" }, 600);
  });



  sequenceBtn.click(() => {
    box.animate({ left: "+=200px" }, 600)
      .animate({ top: "+=100px" }, 600)
      .animate({ width: "80px", height: "80px" }, 600)
      .animate({ left: "0px", top: "0px", width: "100px", height: "100px" }, 600);
  });




  combinedBtn.click(() => {
    box.animate(
      {
        left: "+=150px",
        top: "+=80px",
        width: "130px",
        height: "130px",
        opacity: 0.5,
      },
      1000
    ).animate({ left: "0px", top: "0px", opacity: 1 }, 800);
  });
  resetBtn.click(() => {
    box.animate({ left: "0px", top: "0px", width: "150px", height: "150px", opacity: 1 }, 600);
  });

  $("#animation").append(box, basicBtn, sequenceBtn, combinedBtn, resetBtn);
});
