function show(data) {
  document.getElementById("output").innerHTML =
    "<pre>" + JSON.stringify(data, null, 2) + "</pre>";
}

async function loadMenu() {
  const res = await fetch("/menu");
  const data = await res.json();
  show(data);
}

async function loadVeg() {
  const res = await fetch("/menu/vegetarian");
  const data = await res.json();
  show(data);
}

async function loadCategories() {
  const res = await fetch("/menu/categories");
  const data = await res.json();
  show(data);
}
