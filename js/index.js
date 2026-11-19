const greetingElement = document.querySelector("#greeting-text");
const clockElement = document.querySelector("#live-clock");
const clockFormatter = new Intl.DateTimeFormat("sl-SI", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23"
});

function updateGreetingAndClock() {
  const now = new Date();
  const hour = now.getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Dobro jutro";
  } else if (hour < 18) {
    greeting = "Dober dan";
  } else {
    greeting = "Dober večer";
  }

  greetingElement.textContent = greeting;
  clockElement.textContent = clockFormatter.format(now);
  clockElement.dateTime = now.toISOString();
}

updateGreetingAndClock();
window.setInterval(updateGreetingAndClock, 1000);
