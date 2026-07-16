export function menuPage(){
  const content = document.getElementById("content");
  const h1 = document.createElement("h1")
  h1.textContent = "This is the menu page."

  content.innerHTML = "";
  content.appendChild(h1)
}