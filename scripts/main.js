const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/pgr-white-hair.jpg") {
    myImage.setAttribute("src", "images/nikke-white-hair.jpg");
    myImage.alt = "White Haired Anime From Nikke";
  } else {
    myImage.setAttribute("src", "images/pgr-white-hair.jpg");
  }
});

const myButton = document.querySelector("button");
const myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (myName) {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Welcome to Albinas' Webpage, ${myName}`;
  } else {
    setUserName();
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Welcome to Albinas' Webpage, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
