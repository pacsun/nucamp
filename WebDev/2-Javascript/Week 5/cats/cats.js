const url = "https://api.thecatapi.com/v1/images/search";

async function fetchRandomCat() {
  try {
    let response = await fetch(url);
    let cats = await response.json();
    console.log(cats);
    for (let i = 0; i < cats.length; i++) {
      console.log(cats[i]);
      displayCat(cats[i]);
    }
  } catch (err) {
    console.log("Something happened. Could not load image: " + err.message);
  }
}
function displayCat(cat) {
  const img = document.createElement("img");
  img.src = cat.url;
  img.alt = "Random cat photo";
  img.width = 500;
  img.style.border = "5px solid red";
  //img.style.borderWidth = 5;
  //img.style.borderColor = "green";
  document.querySelector("#cat").appendChild(img);
}
