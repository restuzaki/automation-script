(function () {
  const radios = document.querySelectorAll('input[type="radio"]');
  const groups = {};

  radios.forEach((radio) => {
    if (!groups[radio.name]) {
      groups[radio.name] = [];
    }
    groups[radio.name].push(radio);
  });

  Object.values(groups).forEach((group) => {
    const randomIndex = Math.floor(Math.random() * group.length);
    group[randomIndex].click();
  });

  console.log("Kuesioner terisi acak!");
})();
