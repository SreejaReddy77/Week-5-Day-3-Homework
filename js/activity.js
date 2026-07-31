$(document).ready(function () {
  const activityCells = $("#activities-table tbody td");
  const displaySelected = $("#displaySelected");
  const selectedActivities = $("#selectedActivities");

  activityCells.each(function () {
    const cell = $(this);
    const activityText = cell.text().trim();

    // "Not Available" activities cannot be selected.
    if (activityText === "Not Available") {
      cell.addClass("not-available");
      return;
    }

    cell.addClass("selectable-activity");

    cell.on("click", function () {
      const selectedCell = $(this);
      const activityName = selectedCell.text().trim();

      /*
       * Find the clicked cell's column number.
       * Because the row begins with an activity heading,
       * this index matches the relevant table heading.
       */
      const columnIndex = selectedCell.index();

      // Get the cliff name from the table heading.
      const cliffName = $("#activities-table thead th")
        .eq(columnIndex)
        .text()
        .trim();

      // Create a unique ID for the selected activity.
      const selectionId =
        "selection-" + selectedCell.closest("tr").index() + "-" + columnIndex;

      // Check whether the activity is already selected.
      if (selectedCell.hasClass("tdhighlight")) {
        // Deselect the table cell.
        selectedCell.removeClass("tdhighlight");

        // Remove the matching activity from the results.
        $("#" + selectionId).remove();
      } else {
        // Select the table cell.
        selectedCell.addClass("tdhighlight");

        // Display activity name together with its cliff location.
        const selectedItem = $("<p></p>")
          .attr("id", selectionId)
          .text(activityName + " at " + cliffName);

        selectedActivities.append(selectedItem);
      }

      // Show or hide the selected activities box.
      if (selectedActivities.children("p").length > 0) {
        displaySelected.addClass("show-selected");
      } else {
        displaySelected.removeClass("show-selected");
      }
    });
  });

  // Get Info button
  $("#getInfo").on("click", function () {
    const email = $("#email").val().trim();
    const selectedCount = selectedActivities.children("p").length;

    if (selectedCount === 0) {
      alert("Please select at least one activity.");
      return;
    }

    if (email === "") {
      alert("Please enter your email address.");
      $("#email").focus();
      return;
    }

    if (!$("#email")[0].checkValidity()) {
      alert("Please enter a valid email address.");
      $("#email").focus();
      return;
    }

    alert("Activity information will be sent to " + email + ".");
  });
});
