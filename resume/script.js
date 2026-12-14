$(document).ready(function () {
  // 1. Smooth fade-in on page load
  $(".fade-in").hide().fadeIn(450);

  // 2. Load saved theme preference
  if (localStorage.getItem("theme") === "light") {
    $("body").addClass("light-mode");
    $("#theme-toggle i").removeClass("fa-sun").addClass("fa-moon");
  }

  // Toggle dark/light theme
  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("light-mode");
    const isLight = $("body").hasClass("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    $(this)
      .find("i")
      .toggleClass("fa-sun", !isLight)
      .toggleClass("fa-moon", isLight);
  });

  // 3. Load saved profile photo if user uploaded one
  const savedPhoto = localStorage.getItem("profilePhoto");
  if (savedPhoto) {
    $("#profile-img").attr("src", savedPhoto);
  }

  // Handle new photo upload and save to localStorage
  $("#photo-upload").on("change", function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      const dataUrl = e.target.result;
      $("#profile-img").attr("src", dataUrl);
      localStorage.setItem("profilePhoto", dataUrl);
    };
    reader.readAsDataURL(file);
  });

 

  // 5. Auto-fill today's date on the Bio-Data page
  if ($("#current-date").length) {
    const today = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    $("#current-date").text(today);
  }
});