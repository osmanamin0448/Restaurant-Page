class ContactPage{
    constructor(_position, _contact, _email){
      this.position = _position;
      this.contact = _contact;
      this.email = _email
    }
}
const seniorChef = new ContactPage("Senior Chef", "0244 111 111","seniorchef@gmail.com" );
const juniorChef = new ContactPage("Junior Chef", "0244-222-222","juniorchef@gmail.com");
const waiter = new ContactPage("Waiter", "0244-333-333","waiter@gmail.com");

const contacts = [seniorChef, juniorChef, waiter];

export function contactPage(){
  const content = document.getElementById("content");
  content.innerHTML = "";
  
  const h1 = document.createElement("h1")
  h1.textContent = "Contact Us"
  content.appendChild(h1);

  contacts.forEach((person) => {
    const info = document.createElement("div");
    info.classList.add("info")

    const position = document.createElement("h3");
    position.textContent = person.position
    position.classList.add("position")

    const telephone = document.createElement("p");
    telephone.textContent = person.contact
    telephone.classList.add("telephone");

    const email = document.createElement("p")
    email.textContent = person.email;
    email.classList.add("email");
    
    info.append(position, telephone, email);
    content.appendChild(info);
  })
}