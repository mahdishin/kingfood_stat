/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const selectAll = document.getElementById("selectAllActivities");
  const checkboxes = document.querySelectorAll(".activity-checkbox");
  const selectedCount = document.getElementById("selectedCount");
  const bulkAction = document.getElementById("bulkAction");
  const applyButton = document.getElementById("applyBulkAction");
  const bulkForm = document.getElementById("bulkActionForm");
  const bulkActionInput = document.getElementById("bulkActionInput");
  const selectedInputs = document.getElementById("bulkSelectedInputs");
  const SCROLL_KEY = "adminSecurityScrollPosition";

  function getSelected() {
    return Array.from(checkboxes).filter(cb => cb.checked);
  }

  function updateBulkUI() {
    if (!selectedCount || !applyButton) return;

    const selected = getSelected();
    const count = selected.length;

    selectedCount.textContent = count + " selected";
    applyButton.disabled = (count === 0 || !bulkAction.value);

    if (selectAll) {
      if (count === 0) {
        selectAll.checked = false;
        selectAll.indeterminate = false;
      } else if (count === checkboxes.length) {
        selectAll.checked = true;
        selectAll.indeterminate = false;
      } else {
        selectAll.checked = false;
        selectAll.indeterminate = true;
      }
    }
  }

  if (selectAll) {
    selectAll.addEventListener("change", function () {
      checkboxes.forEach(cb => { cb.checked = selectAll.checked; });
      updateBulkUI();
    });
  }

  checkboxes.forEach(cb => {
    cb.addEventListener("change", updateBulkUI);
  });

  if (bulkAction) {
    bulkAction.addEventListener("change", updateBulkUI);
  }

  if (applyButton) {
    applyButton.addEventListener("click", function () {
      const selected = getSelected();
      if (selected.length === 0 || !bulkAction.value) return;

      if (bulkAction.value === "delete_ips") {
        if (!confirm("Are you sure you want to delete the selected IP records and their reports?")) return;
      }
      if (bulkAction.value === "delete_reports") {
        if (!confirm("Are you sure you want to clear all reports for the selected IPs?")) return;
      }

      bulkActionInput.value = bulkAction.value;
      selectedInputs.innerHTML = "";

      selected.forEach(cb => {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = "selected_ids";
        input.value = cb.value;
        selectedInputs.appendChild(input);
      });

      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
      bulkForm.submit();
    });
  }

  const savedScroll = sessionStorage.getItem(SCROLL_KEY);
  if (savedScroll !== null) {
    const scrollPosition = parseInt(savedScroll, 10);
    requestAnimationFrame(function () {
      window.scrollTo({ top: scrollPosition, behavior: "instant" });
      sessionStorage.removeItem(SCROLL_KEY);
    });
  }

  document.querySelectorAll("form[method='post']").forEach(function (form) {
    form.addEventListener("submit", function () {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    });
  });

  updateBulkUI();
});
