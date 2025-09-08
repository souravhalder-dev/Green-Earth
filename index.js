let cardData = [];
async function cart(id) {
  const response = await fetch(
    `https://openapi.programming-hero.com/api/plant/${id}`
  );
  const data = await response.json();
  // console.log(data.plants);
  const currentData = data.plants;
  const currentIndex = cardData.findIndex((el) => el.id === currentData.id);
  if (currentIndex === -1) {
    const dataQ = { ...currentData, quantity: 1 };
    cardData.push(dataQ);
  } else {
    cardData[currentIndex].quantity += 1;
  }

  displayCart(cardData);
}

// deleted x
async function deletedCard(id) {
  // Actually update cardData with the filtered result
  cardData = cardData.filter((el) => el.id !== id);

  // Call displayCart with updated cardData
  displayCart(cardData);
}

function displayCart(allCarts) {
  console.log(allCarts);
  const cartdiv = document.getElementById("yourcart");

  cartdiv.innerHTML = " ";

  allCarts.forEach((cart) => {
    const carteE = document.createElement("div");
    carteE.innerHTML = `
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
    cartdiv.appendChild(carteE);
  });

  let price = 0;
  const totalPrice = document.getElementById("price");
  totalPrice.innerText = 0;
  for (const item of cardData) {
    const totalSinglePrice = item.price * item.quantity;
    price += totalSinglePrice;
  }
  totalPrice.innerText = price;
}

// deletedCard()

const localCategory = () => {
  const url = "https://openapi.programming-hero.com/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCategroy(data.categories));
};

const displayCategroy = (cats) => {
  const discat = document.getElementById("category");
  discat.innerHTML = "";

  // Add All Tree button
  const alltreebtn = document.createElement("div");
  alltreebtn.innerHTML = `
    <button id="cat-btnalltree" onclick="localid('alltree')" class="text-black text-left hover:text-white font-medium w-[100%] hover:bg-[#15803d] cat-btn">
      All tree
    </button>`;
  discat.appendChild(alltreebtn);

  // Add other category buttons
  cats.forEach((cat) => {
    const creste = document.createElement("div");
    creste.innerHTML = `
      <button id="cat-btn${cat.id}" onclick="localid('${cat.id}')" class="text-black text-left hover:text-white font-medium w-[100%] hover:bg-[#15803d] cat-btn">
        ${cat.category_name}
      </button>`;
    discat.appendChild(creste);
  });
};

const localid = async (id) => {
  let url;
  if (id === "alltree") {
    url = "https://openapi.programming-hero.com/api/plants";
  } else {
    url = `https://openapi.programming-hero.com/api/category/${id}`;
  }

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const getbtn = document.getElementById(`cat-btn${id}`);
      removeaActive();
      getbtn?.classList.add("active");
      displayCard(data.plants);
    })
    .catch((err) => {
      console.error("Fetch error:", err);
    });
};

// Make sure you have removeaActive() and displayCard() functions defined!

// card
const displayCard = (posts) => {
  const cards = document.getElementById("card");

  cards.innerHTML = "";
  for (const post of posts) {
    const crCard = document.createElement("div");
    crCard.innerHTML = `
     <section class="w-full">
  <div class="w-full h-full bg-white rounded-lg shadow-sm p-4 crbtn">
    <img class="w-full h-[178px] object-cover rounded-md" src="${post.image}" alt="" />
    
    <h1 onclick="loaddital(${post.id})" class="text-sm font-bold mt-3 break-words">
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
};

// modal-1
const loaddital = async (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  const res = await fetch(url);
  const detials = await res.json();
  displayWorld(detials.plants);
};
const displayWorld = (detials) => {
  const ditalsDisplay = document.getElementById("dietals-containner");
  ditalsDisplay.innerHTML = `
  <h1  class="text-sm font-bold mt-3">${detials.name}</h1>
  <img class="w-full h-[178px]" src="${detials.image}" alt="" />
  <h3 class="font-bold ">category:  ${detials.category}</h3>
   <p class="font-bold text-base">Price:</p><span>৳ ${detials.price}</span>
 <p class="font-bold text-base text-[#1f2937] mt-2">Description:
                  ${detials.description}
                </p>
  `;
  document.getElementById("my_modal_5").showModal();
};

// all tree remove active
document.getElementById("treec").addEventListener("click", function () {
  removeaActive(); // <-- remove active from all buttons
  const aliment = document.getElementById("treec");
  aliment.classList.add("active");
});

// remove active
const removeaActive = () => {
  const catbtn = document.querySelectorAll(".cat-btn");

  catbtn.forEach((btn) => btn.classList.remove("active"));
};

localCategory();
localid("alltree");
