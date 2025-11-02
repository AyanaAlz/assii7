$(document).ready(function () {

  const images = [
    "https://i.pinimg.com/736x/e6/82/43/e68243a6abc28faf25b7c36bdacd082d.jpg",
    "https://i.pinimg.com/1200x/ba/60/f0/ba60f0130759ba52755a48c3bf25e61f.jpg",
    "https://i.pinimg.com/1200x/03/ef/a1/03efa1bc9074fcca01fc51a419760d9d.jpg"
  ];

  const row = $("<div>").addClass("row justify-content-center g-3");

  $.each(images, (_, src) => {
    const col = $("<div>").addClass("col-md-3 text-center");
    const img = $("<img>")
      .attr("src", src)
      .addClass("img-fluid rounded shadow gallery-img")
      .css({
        cursor: "pointer",
        display: "none"
      });
    img.fadeIn(800);

    img.click(function () {
      $(this).fadeOut(300, function () {
        $(this).toggleClass("enlarged");

        if ($(this).hasClass("enlarged")) {
          $(this)
            .css("transform", "scale(1.2)")
            .addClass("shadow-lg border border-dark");
        } else {
          $(this)
            .css("transform", "scale(1)")
            .removeClass("shadow-lg border border-dark");
        }
        $(this).fadeIn(300);
      });
    });

    col.append(img);
    row.append(col);
  });

  $("#gallery").append(row);
});
