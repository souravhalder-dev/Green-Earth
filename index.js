const localCategory = () => {
  const url = "https://openapi.programming-hero.com/api/categories";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCategroy(data.categories));
};
// card
const localid = (id) => {
  const url = `https://openapi.programming-hero.com/api/category/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayCard(data.plants));
};

// card
const displayCard = (posts) => {
  const cards = document.getElementById("card");

  cards.innerHTML = "";
  for (const post of posts) {
    const crCard = document.createElement("div");
    crCard.innerHTML = `
     <section class="w-full">
              <div
                class="w-full h-full bg-white rounded-lg shadow-sm p-4"
              >
                <img class="w-full h-[178px]" src="${post.image}" alt="" />
                <h1 class="text-sm font-bold mt-3">${post.name}</h1>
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
    creste.innerHTML = `  <button  onclick="localid(${cat.id})" class="text-black text-left  hover:text-white font-medium w-[100%] hover:bg-[#15803d]">
              ${cat.category_name}
            </button>`;
    discat.appendChild(creste);
  });
};

localCategory();

// // card
// const localid = (id) => {
//   const url = `https://openapi.programming-hero.com/api/categories/${id}`;
//   fetch(url)
//     .then((res) => res.json())
//     .then((data) => {
//         console.log(data); // Inspect structure
//       displayCard(data); // Adjust if needed
//     });
// };

// const displayCard = (cards) => {
//   const cd = document.getElementById("card");
//   cd.innerHTML = "";
//   console.log(cards);
//   cards.forEach((card) => {
//     console.log(card);
// const CareteCard = document.createElement("div");
// CareteCard.innerHTML = `
//   <section class="w-[330px] h-[373.8px] bg-white p-4">
//     <img src="${card.image}" alt="${card.name}" />
//     <h1 class="translate-x-4 font-bold">${card.name}</h1>
//     <p class="text-[#1f2937] mt-3">${card.description}</p>
//     <div class="flex justify-between mt-3">
//       <button class="w-[86px] h-[28px] bg-[#dcfce7] rounded-sm">
//         ${card.category}
//       </button>
//       <span>৳${card.price}</span>
//     </div>
//     <button class="bg-[#15803d] w-[298px] h-[42px] rounded-full mt-3">
//       Add to Cart
//     </button>
//   </section>
// `;
//     // cd.appendChild(CareteCard);
//   });
// };

// Example usage
// localid('01'); // Replace with actual category ID
