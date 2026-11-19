const activities = [
  {
    title: "Skupna vožnja",
    description: "Predlog za vožnjo po okolici z drugimi ljubitelji Tomosov.",
    freeSpots: 4
  },
  {
    title: "Druženje v Laporju",
    description: "Priložnost za spoznavanje članov in pogovor o mopedih.",
    freeSpots: 0
  },
  {
    title: "Tomosove zgodbe",
    description: "Izmenjava spominov, izkušenj in zanimivosti o mopedih Tomos.",
    freeSpots: 6
  },
  {
    title: "Predstavitev mopeda",
    description: "Člani lahko predstavijo svoj moped in njegovo zgodbo.",
    freeSpots: 3
  },
  {
    title: "Načrtovanje izleta",
    description: "Ideja za skupno načrtovanje prihodnje poti s Tomosi.",
    freeSpots: 8
  }
];

const activityCards = document.querySelector("#activity-cards");

for (const activity of activities) {
  const card = document.createElement("article");
  card.className = "activity-card";

  const title = document.createElement("h3");
  title.textContent = activity.title;

  const description = document.createElement("p");
  description.textContent = activity.description;

  const availability = document.createElement("p");
  availability.className = "activity-availability";

  if (activity.freeSpots === 0) {
    availability.textContent = "Zasedeno";
    availability.classList.add("is-full");
  } else {
    availability.textContent = `Prosta mesta: ${activity.freeSpots}`;
  }

  card.append(title, description, availability);
  activityCards.append(card);
}
