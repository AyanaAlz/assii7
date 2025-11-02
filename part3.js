$(document).ready(function () {
  const list = $("<ul>").addClass("list-group w-50 mx-auto mt-3");
  const addBtn = $("<button>").addClass("btn btn-success m-2").text("Add Item");
  const removeBtn = $("<button>").addClass("btn btn-danger m-2").text("Remove Last");

  addBtn.click(() => list.append($("<li>").addClass("list-group-item").text("New item")));
  removeBtn.click(() => list.children().last().remove());



  const images = [
    "https://i.pinimg.com/736x/81/25/68/81256881c297f8ed5f72336bef10d878.jpg",
    "https://i.pinimg.com/736x/8d/ae/8d/8dae8d874cf5d07481f85517f71f2cb7.jpg",
    "https://i.pinimg.com/736x/6b/56/e8/6b56e8de18a5f97363abbbf2709588a1.jpg",
    "https://i.pinimg.com/736x/71/9b/c8/719bc89fac7fdb91e07b1a3787dbbfac.jpg",
    "https://i.pinimg.com/736x/e7/08/bd/e708bdc5b5b5617a418fc4cfcb79c6d1.jpg"
  ];
  const image = $("<img>")
    .css({ width: "250px", height: "250px", borderRadius: "10px" })
    .addClass("img-thumbnail mt-3");

  const changeImgBtn = $("<button>")
    .addClass("btn btn-primary m-2")
    .text("Change Image")
    .click(() => {
      const randomImg = images[Math.floor(Math.random() * images.length)];
      image.attr("src", randomImg);
    });

  const link = $("<a>")
    .attr("href", "https://ayanaalz.github.io/assig55/")
    .attr("target", "_blank")
    .text("Visit My site")
    .addClass("d-block mt-3");

  const changeLinkBtn = $("<button>")
    .addClass("btn btn-warning m-2")
    .text("Change Link")
    .click(() => {
      link.attr("href", "https://ayanaalz.github.io/assign4/").text("Or Visit my Cat Cafe");
    });




  const form = $("<form>").addClass("mt-4");
  const nameInput = $("<input>")
    .attr({ type: "text", placeholder: "Enter name" })
    .addClass("form-control mb-2");
  const emailInput = $("<input>")
    .attr({ type: "email", placeholder: "Enter email" })
    .addClass("form-control mb-2");
  const output = $("<p>").addClass("mt-2 fw-bold");

  form.append(nameInput, emailInput);
  nameInput.on("keyup", () => output.text(`Name: ${nameInput.val()} | Email: ${emailInput.val()}`));
  emailInput.on("keyup", () => output.text(`Name: ${nameInput.val()} | Email: ${emailInput.val()}`));


  
  $("#domArea").append("<h4>Task 5</h4>", list, addBtn, removeBtn);
  $("#domArea").append("<h4>Task 6</h4>", image, changeImgBtn, link, changeLinkBtn);
  $("#domArea").append("<h4>Task 7</h4>", form, output);
});
