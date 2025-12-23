(function () {
  const groups = {};
  document.querySelectorAll('input[type="radio"]').forEach((radio) => {
    if (!groups[radio.name]) groups[radio.name] = [];
    groups[radio.name].push(radio);
  });

  Object.values(groups).forEach((group) => {
    const positiveOptions = group.filter((radio) => {
      const labelText = (
        radio.closest("label")?.innerText ||
        radio.parentElement?.innerText ||
        ""
      ).toLowerCase();
      return labelText.includes("puas") && !labelText.includes("tidak");
    });

    if (positiveOptions.length > 0) {
      const randomIndex = Math.floor(Math.random() * positiveOptions.length);
      positiveOptions[randomIndex].click();
    } else {
      const lastIndex = group.length - 1;
      const secondLastIndex = group.length > 1 ? group.length - 2 : lastIndex;

      const chosenIndex = Math.random() > 0.5 ? lastIndex : secondLastIndex;

      group[chosenIndex].click();
    }
  });

  console.log("Berhasil!");
})();
