const STORAGE_KEY = "foodMenu";

let foods = [
  {
    id: 1,
    name: "Cheese Pizza",
    category: "Fast Food",
    price: 12,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
  },
  {
    id: 2,
    name: "Butter Chicken",
    category: "Indian",
    price: 15,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
  },
  {
    id: 3,
    name: "Veg Noodles",
    category: "Chinese",
    price: 10,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246",
  },
  {
    id: 4,
    name: "Chocolate Cake",
    category: "Dessert",
    price: 8,
    image: "https://images.unsplash.com/photo-1599785209707-28f8aaf1bcd0",
  },
  {
    id: 5,
    name: "Cold Coffee",
    category: "Beverages",
    price: 6,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
  },
];

var form = document.querySelector("form");
var cards = document.querySelector(".cards");
var updateBtn = document.getElementById("updateBtn");
var editingItemId = null;

function loadFoodsFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) { //Kya parsed sach me array hai? Kabhi kabhi localStorage corrupt ho sakta hai. Agar parsed array nahi hua toh foods ka actual data nahi dkhega 
        foods = parsed;
      }
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
    }
  } catch (e) {
    console.error("Error loading foods from localStorage:", e);
  }
}

function saveFoodsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
  } catch (e) {
    console.error("Error saving foods to localStorage:", e);
  }
}

function printFood() {
  var sum = "";

  foods.forEach(function (elem) {
    sum += `
        <div class="card">
            <div class="card-img">
                <img src="${elem.image}" alt="${elem.name}">
            </div>

            <div class="card-body">
                <h3>${elem.name}</h3>
                <p class="category">${elem.category}</p>
                <p class="price">$${elem.price}</p>

                <div class="card-buttons">
                    <button id="${elem.id}" class="edit">Edit</button>
                    <button id="${elem.id}" class="delete">Delete</button>
                </div>
            </div>
        </div>`;
  });

  cards.innerHTML = sum;
}

loadFoodsFromStorage();
printFood();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log(form.childNodes);
  let newProduct = {
    id: Date.now(),
    name: form.childNodes[1].value,
    category: form.childNodes[3].value,
    price: form.childNodes[5].value,
    image: form.childNodes[7].value,
  };
  foods.push(newProduct);
  saveFoodsToStorage();
  printFood();
  form.reset();
});

cards.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    let id = Number(e.target.id); // GET ID FROM BUTTON

    let index = foods.findIndex(function (item) {
      return item.id === id;
    });

    if (index !== -1) {
      foods.splice(index, 1);
    }

    saveFoodsToStorage();
    printFood();
  }

  if (e.target.classList.contains("edit")) {
    let id = Number(e.target.id);
    
    let foodItem = foods.find(function (item) {
      return item.id === id;
    });

    if (foodItem) {
      // Populate form with current values
      form.childNodes[1].value = foodItem.name;
      form.childNodes[3].value = foodItem.category;
      form.childNodes[5].value = foodItem.price;
      form.childNodes[7].value = foodItem.image;
      
      // Enable update button
      editingItemId = id;
      updateBtn.classList.add("active");
    }
  }
});

// Update button click handler
updateBtn.addEventListener("click", function () {
  if (editingItemId !== null) {
    let index = foods.findIndex(function (item) {
      return item.id === editingItemId;
    });

    if (index !== -1) {
      // Update the food item with new values
      foods[index].name = form.childNodes[1].value;
      foods[index].category = form.childNodes[3].value;
      foods[index].price = form.childNodes[5].value;
      foods[index].image = form.childNodes[7].value;
    }

    // Reset form and disable update button
    editingItemId = null;
    updateBtn.classList.remove("active");
    form.reset();
    saveFoodsToStorage();
    printFood();
  }
});



