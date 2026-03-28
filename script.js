let items = [];
let total = 0;

function enterSite() {
  let name = document.getElementById("name").value;

  if (!name) {
    document.getElementById("error").innerText = "Please enter your name";
    return;
  }

  document.getElementById("loginPage").style.display = "none";
  document.getElementById("mainSite").classList.remove("hidden");
}

function togglePass() {
  let p = document.getElementById("password");
  p.type = p.type === "password" ? "text" : "password";
}

function add(name, price) {
  items.push({ name, price });
  total += price;

  document.getElementById("items").innerHTML =
    items.map(i => `${i.name} - ₱${i.price}`).join("<br>");

  document.getElementById("total").innerText = "Total: ₱" + total;
}

function confirm() {
  document.getElementById("receipt").classList.remove("hidden");

  document.getElementById("summary").innerHTML =
    document.getElementById("items").innerHTML;

  document.getElementById("finalTotal").innerText =
    "Total: ₱" + total;

  document.getElementById("code").innerText =
    "Booking Code: " + Math.random().toString(36).substring(2, 7).toUpperCase();
}

function done() {
  document.body.innerHTML =
    "<p class='thankYou'>Thank you for booking!</p>";
}