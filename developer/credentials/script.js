(() => {
  const records = [...document.querySelectorAll(".record")],
    search = document.querySelector("#search"),
    issuer = document.querySelector("#issuer");
  document.querySelector(".controls").hidden = false;
  [...new Set(records.map((r) => r.dataset.issuer))].sort().forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    issuer.append(option);
  });
  function filter() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    records.forEach((record) => {
      record.hidden = !(
        record.dataset.search.includes(query) &&
        (!issuer.value || record.dataset.issuer === issuer.value)
      );
      if (!record.hidden) count++;
    });
    document.querySelector("#count").textContent =
      `${count} of ${records.length} credentials`;
    document.querySelector("#empty").hidden = count !== 0;
  }
  search.addEventListener("input", filter);
  issuer.addEventListener("change", filter);
  filter();
})();
