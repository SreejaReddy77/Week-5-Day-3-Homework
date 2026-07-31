// Partners

let partners = [
  {
    photo: "images/partners/partners-bustour.png",
    name: "Bus Tour",
  },
  {
    photo: "images/partners/partners-cabinrental.png",
    name: "Cabin Rental",
  },
  {
    photo: "images/partners/partners-campingadv.png",
    name: "Camping Adventure",
  },
  {
    photo: "images/partners/partners-collegetours.png",
    name: "College Tours",
  },
  {
    photo: "images/partners/partners-bikerental.png",
    name: "Rental Bike",
  },
  {
    photo: "images/partners/partners-tourgroup.png",
    name: "Tour Group",
  },
];

let partnerList = document.getElementById("partners");

if (partnerList) {
  for (let i = 0; i < partners.length; i++) {
    let partner = document.createElement("li");
    partner.className = "partner";

    let image = document.createElement("img");

    image.src = partners[i].photo;
    image.alt = partners[i].name;

    partner.appendChild(image);
    partnerList.appendChild(partner);
  }
}
