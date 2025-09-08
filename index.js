// ✅ Loading UI handler
function loading(show, ref) {
  const categoryLoader = document.getElementById("category-loader");
  const cardLoader = document.getElementById("card-loader");
  const mainCategory = document.getElementById("category");
  const mainCard = document.getElementById("card");

  if (ref === "cat") {
    categoryLoader.classList.toggle("hidden", !show);
    mainCategory.classList.toggle("hidden", show);
  }

  if (ref === "card") {
    cardLoader.classList.toggle("hidden", !show);
    mainCard.classList.toggle("hidden", show);
  }

  // Optional fallback: if ref is not given, hide all loaders
  if (!ref) {
    categoryLoader.classList.add("hidden");
    mainCategory.classList.remove("hidden");
    cardLoader.classList.add("hidden");
    mainCard.classList.remove("hidden");
  }
}

// ✅ Cart system
let cardData = [];

async function cart(id) {
  const response = await fetch(
    `https://openapi.programming-hero.com/api/plant/${id}`
  );
  const data = await response.json();
  const currentData = data.plants;

  alert(`${currentData.name} added to cart`);

  const currentIndex = cardData.findIndex((el) => el.id === currentData.id);
  if (currentIndex === -1) {
    const dataQ = { ...currentData, quantity: 1 };
    cardData.push(dataQ);
  } else {
    cardData[currentIndex].quantity += 1;
  }

  displayCart(cardData);
}

async function deletedCard(id) {
  cardData = cardData.filter((el) => el.id !== id);
  displayCart(cardData);
}

function displayCart(allCarts) {
  const cartdiv = document.getElementById("yourcart");
  cartdiv.innerHTML = "";

  allCarts.forEach((cart) => {
    const cartEl = document.createElement("div");
    cartEl.innerHTML = `
      <div class="flex justify-between items-center bg-green-50 p-2 mb-2">
        <div>
          <h2 class="font-bold text-base">${cart.name}</h2>
          <p class="text-gray-400">৳${cart.price} x ${cart.quantity}</p>
        </div>
        <div>
          <p onclick="deletedCard(${cart.id})" class="hover:text-red-500 hover:cursor-pointer">x</p>
        </div>
      </div>
    `;
    cartdiv.appendChild(cartEl);
  });

  const totalPrice = document.getElementById("price");
  const price = cardData.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  totalPrice.innerText = price;
}

// ✅ Category loading
const localCategory = () => {
  loading(true, "cat");
  const url = "https://openapi.programming-hero.com/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
};

const displayCategory = (cats) => {
  const discat = document.getElementById("category");
  discat.innerHTML = "";

  // All tree button
  const allTreeBtn = document.createElement("div");
  allTreeBtn.innerHTML = `
    <button id="cat-btnalltree" onclick="localid('alltree')" class="text-black text-left hover:text-white font-medium w-[100%] hover:bg-[#15803d] cat-btn">
      All tree
    </button>`;
  discat.appendChild(allTreeBtn);

  // Category buttons
  cats.forEach((cat) => {
    const create = document.createElement("div");
    create.innerHTML = `
      <button id="cat-btn${cat.id}" onclick="localid('${cat.id}')" class="text-black text-left hover:text-white font-medium w-[100%] hover:bg-[#15803d] cat-btn">
        ${cat.category_name}
      </button>`;
    discat.appendChild(create);
  });

  loading(false, "cat");
};

const localid = async (id) => {
  let url =
    id === "alltree"
      ? "https://openapi.programming-hero.com/api/plants"
      : `https://openapi.programming-hero.com/api/category/${id}`;

  loading(true, "card");

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const getbtn = document.getElementById(`cat-btn${id}`);
      removeActive();
      getbtn?.classList.add("active");
      displayCard(data.plants);
    })
    .catch((err) => {
      console.error("Fetch error:", err);
      loading(false, "card");
    });
};

// ✅ Card rendering
const displayCard = (posts) => {
  const cards = document.getElementById("card");
  cards.innerHTML = "";

  for (const post of posts) {
    const crCard = document.createElement("div");
    crCard.innerHTML = `
     <section class="w-full">
      <div class="w-full h-full bg-white rounded-lg shadow-sm p-4 crbtn">
        <img class="w-full h-[178px] object-cover rounded-md" src="${post.image}" alt="" />
        
        <h1 onclick="loadDetail(${post.id})" class="text-sm font-bold mt-3 break-words">
          ${post.name}
        </h1>

        <p class="text-xs font-semibold text-[#1f2937] mt-2 break-words">
          ${post.description}
        </p>

        <div class="flex flex-col sm:flex-row justify-between mt-2 gap-2">
          <h3 class="bg-[#dcfce7] w-full sm:w-[60%] h-[30px] rounded-lg font-bold text-center flex items-center justify-center text-sm">
            ${post.category}
          </h3>
          <p class="font-bold text-base text-center sm:text-right">৳${post.price}</p>
        </div>

        <button onclick="cart(${post.id})"
          class="w-full h-[43px] text-center rounded-full bg-[#15803d] mt-3 text-white crbtn text-sm sm:text-base"
        >
          Add to Cart
        </button>
      </div>
    </section>
    `;
    cards.appendChild(crCard);
  }

  loading(false, "card");
};

// ✅ Modal details
const loadDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayDetail(details.plants);
};

const displayDetail = (details) => {
  const detailsDisplay = document.getElementById("details-container");
  detailsDisplay.innerHTML = `
    <h1 class="text-sm font-bold mt-3">${details.name}</h1>
    <img class="w-full h-[178px]" src="${details.image}" alt="" />
    <h3 class="font-bold">Category: ${details.category}</h3>
    <p class="font-bold text-base">Price: ৳${details.price}</p>
    <p class="font-bold text-base text-[#1f2937] mt-2">Description: ${details.description}</p>
  `;
  document.getElementById("my_modal_5").showModal();
};

// ✅ Active class handler
document.getElementById("treec").addEventListener("click", function () {
  removeActive();
  this.classList.add("active");
});

const removeActive = () => {
  const catbtn = document.querySelectorAll(".cat-btn");
  catbtn.forEach((btn) => btn.classList.remove("active"));
};

// ✅ Initial calls
localCategory();
localid("alltree");
