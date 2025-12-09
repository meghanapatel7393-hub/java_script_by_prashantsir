let bagItems;
let itemsContainerElement = document.querySelector(".items-container");

function onLoad() {
  bagItems = JSON.parse(localStorage.getItem("bagItems")) || [];
  displayItemsOnHomePage();
  displayBagIcon();
}
onLoad();
function displayBagIcon() {
  let bagItemCountElement = document.querySelector(".bag-item-count");
  if (bagItems.length > 0) {
    bagItemCountElement.style.visibility = "visible";
    bagItemCountElement.innerText = bagItems.length;
  } else {
    bagItemCountElement.style.visibility = "hidden";
  }
}

function addToBag(itemId) {
  bagItems.push(itemId);
  console.log(bagItems);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
}

function displayItemsOnHomePage() {
  if (!itemsContainerElement) {
    return;
  }
  let innerHTML = ``;
  items.forEach((item) => {
    innerHTML += ` 
  <div class="item-container" key=${item.id} id=${item.id}>
    <img class="item-img" src=${item.image} alt="image1" />
    <div class="rating">${item.rating.stars} ★ | ${item.rating.count}</div>
    <div class="company-name">${item.company}</div>
    <div class="item-name">${item.item_name}</div>
    <div class="price">
      <span class="current-price">Rs ${item.current_price}</span>
      <span class="original-price">Rs ${item.original_price}</span>
      <span class="discount-percentage">${item.discount_percentage}% OFF</span>
    </div>
    <button class="btn-add-bag" onclick="addToBag(${item.id})">Add To bag</button>
  </div>`;
  });

  itemsContainerElement.innerHTML = innerHTML;
}

// let item = {
//   item_image: "images/1.jpg",
//   rating: {
//     stars: 4.5,
//     count: 1400,
//   },
//   company_name: "Carton London",
//   item_name: "Rhodium-Plated CZ Floral Studs",
//   current_price: 606,
//   original_price: 1045,
//   discount_percentage: 42,
// };
// itemsContainerElement.innerHTML = `
//         <div class="item-container">
//           <img class="item-img" src=${item.item_image} alt="image1" />
//           <div class="rating">${item.rating.stars} ★ | ${item.rating.count}</div>
//           <div class="company-name">${item.company_name}</div>
//           <div class="item-name">${item.item_name}</div>
//           <div class="price">
//             <span class="current-price">Rs ${item.current_price}</span>
//             <span class="original-price">Rs ${item.original_price}</span>
//             <span class="discount-percentage">${item.discount_percentage}% OFF</span>
//           </div>
//         </div>

//         <button class="btn-add-bag">Add To bag</button>`;
