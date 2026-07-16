import bankuImage from "./images/banku1.jpeg";
import ampesiImage from "./images/ampesi1.jpeg";

export function homePage() {
  const content = document.getElementById("content")
  content.innerHTML = "";
  
  const h1 = document.createElement("h1");
  h1.textContent = "Welcome to My Second Wife Restaurant"
  
  const imageContianer = document.createElement("div")
  imageContianer.classList.add("image-container")
  
  
  const _bankuImage = document.createElement("img")
  _bankuImage.src = bankuImage
  _bankuImage.alt = "this is an image of banku";
  
  
  const _ampseImage = document.createElement("img");
  _ampseImage.src = ampesiImage;
  _ampseImage.alt = "This is an image of ampesi";
  
  content.appendChild(h1);
  imageContianer.append(_bankuImage, _ampseImage)
  content.appendChild(imageContianer)

  const h3 = document.createElement("h3");
  h3.textContent = "WHAT DEFINE US";

  const para = document.createElement("p");
  para.textContent =
    "Since 2026, Consuelo's has been dedicated to crafting artisanal pastries using traditional French techniques and locally sourced organic ingredients. What started as a small passion project in the heart of the city has quickly grown into a beloved destination for those seeking a sweet escape.";

  const locationContainer = document.createElement("div");
  locationContainer.classList.add("location-container");

  const l_h3 = document.createElement("h3");
  l_h3.textContent = "Location: Kumasi-Amakom, Oxford street";
  l_h3.classList.add("l-h3");


  locationContainer.append(l_h3);

  content.append(h3, para, locationContainer);
}