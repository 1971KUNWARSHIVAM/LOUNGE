const greetUser = () => {
  const hour = new Date().getHours();
  let greeting = "Welcome to Campus Lounge!";
  if (hour < 12) greeting = "Good morning, champ!";
  else if (hour < 18) greeting = "Good afternoon, buddy!";
  else greeting = "Good evening, legend!";
  document.querySelector(".hero p").textContent = greeting;
};

const updateClock = () => {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
};
setInterval(updateClock, 1000);

const fetchStatus = async (serviceId, serviceName) => {
  try {
    const res = await fetch(`/api/status?service=${serviceName}`);
    const data = await res.json();
    document.getElementById(serviceId).textContent = data.status || "Pending";
  } catch {
    document.getElementById(serviceId).textContent = "⚠️ Error";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  greetUser();
  updateClock();

  fetchStatus("messStatus", "mess");
  fetchStatus("laundryStatus", "laundry");
  fetchStatus("waterStatus", "water");
  fetchStatus("snackStatus", "snack");
  fetchStatus("teaStatus", "tea");
  fetchStatus("addonStatus", "addon");
});

