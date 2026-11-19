const calculatorForm = document.querySelector("#ride-calculator");
const distanceInput = document.querySelector("#distance");
const speedInput = document.querySelector("#speed");
const resultElement = document.querySelector("#ride-result");

calculatorForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const distance = distanceInput.valueAsNumber;
  const speed = speedInput.valueAsNumber;
  const totalMinutes = Math.max(1, Math.round((distance / speed) * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  resultElement.textContent = `Ocenjen čas vožnje: ${hours} h ${minutes} min (približno ${totalMinutes} min).`;
});
