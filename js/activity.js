$(document).ready(function () {
  // Select all activity cells except the first cell of each row.
  const activityCells = $("#activities tbody td:not(:first-child)");

  activityCells.each(function () {
    const cell = $(this);
    const activityText = cell.text().trim();

    // Only available activities can be selected.
    if (activityText !== "Not Available") {
      cell.addClass("selectable-activity");

      cell.on("click", function () {
        $(this).toggleClass("selected-activity");
      });
    } else {
      cell.addClass("not-available");
    }
  });
});
