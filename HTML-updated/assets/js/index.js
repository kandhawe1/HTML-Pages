var acc = document.querySelectorAll(".acc-item");

$(".acc-container .acc-item:first-child").addClass("active");
$(".acc-container .acc-item:nth-child(1) .panel").slideDown();

acc.forEach((el) =>
  el.addEventListener("click", () => {
    if (el.classList.contains("active")) {
      $(el).find(".panel").slideUp();
      $(el).removeClass("active");
    } else {
      $(".panel").slideUp();
      $(".acc-item").removeClass("active");
      $(el).find(".panel").slideDown();
      $(el).addClass("active");
    }
  })
);

// Accordian Faq Starts
var acc = document.querySelectorAll(".acc-faq");

$(".faq-acc-container .acc-faq:first-child").addClass("active");
$(".faq-acc-container .acc-faq:nth-child(1) .panel").slideDown();

acc.forEach((el) =>
  el.addEventListener("click", () => {
    if (el.classList.contains("active")) {
      $(el).find(".panel").slideUp();
      $(el).removeClass("active");
    } else {
      $(".panel").slideUp();
      $(".acc-faq").removeClass("active");
      $(el).find(".panel").slideDown();
      $(el).addClass("active");
    }
  })
);

// Accordian Faq Ends
