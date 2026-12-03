console.log("Spotter GH is running!");
const cars = [
  {
    make: "Nissan",
    model: "Skyline R34 GT-R",
    year: 2001,
    site: "Cantonments, Accra",
    image: "images/skyline34gt-r.webp"
  },
  // add the others here
  {  
    make: "Toyota",
    model: "Supra mk4",
    year: 2001,
    site: "Adum, Kumasi",
    image: "images/supramk4.jpg"
  },
   {  
    make: "Ford",
    model: "Mustang GT 5.0",
    year: 2021,
    site: "Adum, Kumasi",
    image: "images/mustanggt5_0.jpg"
  },
   {  
    make: "Volvo",
    model: "V60",
    year: 2023,
    site: "East Legon, Accra",
    image: "images/volvov60.jpg"
  },
   {  
    make: "Chevrolet",
    model: "c4 Corvette",
    year: 1996,
    site: "Airport Res. , Accra",
    image: "images/c4corvette.jpg"
  },
  {  
    make: "Mercedes-Benz",
    model: "AMG GT-63 coupe",
    year: 2024,
    site: "Airport Res. , Accra",
    image: "images/amg_gt63.jpg"
  }


];
const carList = document.querySelector(".car-list");

cars.forEach((car) => {
  carList.innerHTML += `
    <div class="car-card">
      <img src="${car.image}" alt="${car.make} ${car.model}">
      <h2>${car.make} ${car.model}</h2>
      <p>${car.year} · Spotted at ${car.site}</p>
    </div>
  `;
});