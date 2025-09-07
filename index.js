const localCategory = () => {
  const url = "https://openapi.programming-hero.com/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCategroy(data.categories));
};

// all tree modal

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
// card
const localid = (id) => {
  const url = `https://openapi.programming-hero.com/api/category/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const getbtn = document.getElementById(`cat-btn${id}`);
      //   console.log(getbtn);
      removeaActive();
      getbtn.classList.add("active");
      displayCard(data.plants);
    });
};

// ******************

// *******************************************

// all tree
const alltree = () => {
  const url = "https://openapi.programming-hero.com/api/plants";
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      displayaallTree(data.plants);
    });
};
const displayaallTree = (tree) => {
  //   console.log(tree);
  const ca = document.getElementById("card");
  ca.innerHTML = "";
  for (const tr of tree) {
    const crCard = document.createElement("div");
    crCard.innerHTML = `
     <section  class="w-full ">
              <div id="allTree"
                class="w-full h-full bg-white rounded-lg shadow-sm p-4 "
              >
                <img class="w-full h-[178px]" src="${tr.image}" alt="" />
                <h1 onclick="load ()" class="text-sm font-bold mt-3">${tr.name}</h1>
                <p class="text-xs font-semibold text-[#1f2937] mt-2">
                  ${tr.description}
                </p>
                <div class="flex justify-between mt-2">
                  <h3
                    class="bg-[#dcfce7] h-[28px] rounded-lg font-bold text-center"
                  >
                    ${tr.category}
                  </h3>
                  <p class="font-bold text-base">৳${tr.price}</p>
                </div>
                <button
                  class="w-full h-[43px] text-center rounded-full bg-[#15803d] mt-3 text-white"
                >
                  Add to Cart
                </button>
              </div>
            </section>
    `;
    ca.appendChild(crCard);
  }
};
alltree();

// modal

// card
const displayCard = (posts) => {
  const cards = document.getElementById("card");

  cards.innerHTML = "";
  for (const post of posts) {
    const crCard = document.createElement("div");
    crCard.innerHTML = `
     <section  class="w-full">
              <div
                class="w-full h-full bg-white rounded-lg shadow-sm p-4  "
              >
                <img class="w-full h-[178px]" src="${post.image}" alt="" />
                <h1 onclick="loaddital(${post.id})" class="text-sm font-bold mt-3">${post.name}</h1>
                <p class="text-xs font-semibold text-[#1f2937] mt-2">
                  ${post.description}
                </p>
                <div class="flex justify-between mt-2">
                  <h3
                    class="bg-[#dcfce7] h-[28px] rounded-lg font-bold text-center"
                  >
                    ${post.category}
                  </h3>
                  <p class="font-bold text-base">৳${post.price}</p>
                </div>
                <button
                  class="w-full h-[43px] text-center rounded-full bg-[#15803d] mt-3 text-white"
                >
                  Add to Cart
                </button>
              </div>
            </section>
    `;
    cards.appendChild(crCard);
  }
};

// category
const displayCategroy = (cats) => {
  const discat = document.getElementById("category");
  //   discat.innerHTML = "";
  cats.forEach((cat) => {
    const creste = document.createElement("div");
    creste.innerHTML = `  <button  id="cat-btn${cat.id}" onclick="localid(${cat.id})" class="text-black text-left  hover:text-white font-medium w-[100%] hover:bg-[#15803d] cat-btn">
              ${cat.category_name}
            </button>`;
    discat.appendChild(creste);
  });
};

localCategory();
