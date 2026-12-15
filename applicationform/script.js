$(document).ready(function () {

  // Helper function to show error on a field
  function showError($field, message) {
    $field.addClass("input-error");
    $field.closest(".form-group").find(".error-msg").text(message);
  }

  // Helper function to clear all previous errors
  function clearErrors() {
    $(".input-error").removeClass("input-error");
    $(".error-msg").text("");
  }

  // Clear field error as user types or changes input
  $("#registrationForm input, #registrationForm select, #registrationForm textarea").on("input change", function () {
    $(this).removeClass("input-error");
    $(this).closest(".form-group").find(".error-msg").text("");
  });

  // Handle Form Submission
  $("#registrationForm").on("submit", function (e) {
    e.preventDefault();
    clearErrors();

    let isValid = true;

    // Gather values
    const fullName = $("#fullName").val().trim();
    const dob = $("#dob").val();
    const gender = $('input[name="gender"]:checked').val();
    const category = $("#category").val();
    const email = $("#email").val().trim();
    const phone = $("#phone").val().trim();
    const address = $("#address").val().trim();
    const tenthPercent = $("#tenthPercent").val().trim();
    const twelfthPercent = $("#twelfthPercent").val().trim();
    const examType = $("#examType").val();
    const examRank = $("#examRank").val().trim();
    const branch = $("#branch").val();
    const isDeclared = $("#declaration").is(":checked");

    // Validation Checks
    if (fullName.length < 3) {
      showError($("#fullName"), "Please enter a valid full name (at least 3 characters).");
      isValid = false;
    }

    if (!dob) {
      showError($("#dob"), "Date of birth is required.");
      isValid = false;
    }

    if (!gender) {
      $("#genderError").text("Please select your gender.");
      isValid = false;
    }

    if (!category) {
      showError($("#category"), "Please select a category.");
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showError($("#email"), "Please enter a valid email address.");
      isValid = false;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      showError($("#phone"), "Enter a valid 10-digit Indian mobile number.");
      isValid = false;
    }

    if (address.length < 10) {
      showError($("#address"), "Please enter your complete address.");
      isValid = false;
    }

    if (tenthPercent === "" || Number(tenthPercent) < 0 || Number(tenthPercent) > 100) {
      showError($("#tenthPercent"), "Enter a valid percentage between 0 and 100.");
      isValid = false;
    }

    if (twelfthPercent === "" || Number(twelfthPercent) < 0 || Number(twelfthPercent) > 100) {
      showError($("#twelfthPercent"), "Enter a valid percentage between 0 and 100.");
      isValid = false;
    }

    if (!examType) {
      showError($("#examType"), "Please select an entrance exam.");
      isValid = false;
    }

    if (!examRank) {
      showError($("#examRank"), "Please enter your rank or 'N/A'.");
      isValid = false;
    }

    if (!branch) {
      showError($("#branch"), "Please select your preferred branch.");
      isValid = false;
    }

    if (!isDeclared) {
      $("#declarationError").text("You must agree to the declaration before submitting.");
      isValid = false;
    }

    // Stop if validation fails
    if (!isValid) {
      $("html, body").animate({
        scrollTop: $(".input-error, .error-msg:not(:empty)").first().offset().top - 100
      }, 400);
      return;
    }

    // Generate Application ID & Timestamp
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const appId = `BIT-2026-${randomNum}`;
    const timestamp = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });

    // Populate the Confirmation Slip
    $("#outAppId").text(appId);
    $("#outTimestamp").text(timestamp);
    $("#outFullName").text(fullName);
    $("#outDob").text(dob);
    $("#outGender").text(gender);
    $("#outCategory").text(category);
    $("#outEmail").text(email);
    $("#outPhone").text(phone);
    $("#outAddress").text(address);
    $("#outTenth").text(tenthPercent + "%");
    $("#outTwelfth").text(twelfthPercent + "%");
    $("#outExamType").text(examType);
    $("#outExamRank").text(examRank);
    $("#outBranch").text(branch);

    // Hide form and display formatted confirmation slip
    $("#formSection").slideUp(300, function () {
      $("#confirmationSection").slideDown(400);
      $("html, body").animate({ scrollTop: 0 }, 300);
    });
  });

  // Reset Form Button
  $("#resetBtn").on("click", function () {
    clearErrors();
  });

  // Print / Save as PDF Button
  $("#printBtn").on("click", function () {
    window.print();
  });

  // Submit Another Application Button
  $("#newAppBtn").on("click", function () {
    $("#registrationForm")[0].reset();
    clearErrors();
    $("#confirmationSection").slideUp(300, function () {
      $("#formSection").slideDown(400);
      $("html, body").animate({ scrollTop: 0 }, 300);
    });
  });

});