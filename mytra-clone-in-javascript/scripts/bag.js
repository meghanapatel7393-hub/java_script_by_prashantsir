let bagItemObjects = [];
const CONVENIENCE_FEES = 99;
function onLoads() {
  loadBagItemsObjects();
}
onLoads();

function displayBagSummary() {
  let bagSummaryElement = document.querySelector(".bag-summary");
  bagSummaryElement.innerHTML = generateBagSummaryHTML(bagItemObjects);
}

function generateBagSummaryHTML(bagItemObjects) {
  let totalMRP = 0;
  let totalDiscount = 0;
  let finalPayment = 0;
  let totalItems = 0;
  let innerHTML = "";
  bagItemObjects.forEach((item) => {
    totalMRP += item.original_price;
    totalDiscount += item.original_price - item.current_price;
    finalPayment += item.current_price + CONVENIENCE_FEES;
    totalItems += 1;
    innerHTML += generateItemHTML(item);
  });

  return `
     <div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totalItems} Items)</div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">Rs ${totalMRP}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount"
                >-Rs${totalDiscount}</span
              >
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">Rs 99</span>
            </div>
            <hr />
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">Rs ${finalPayment}</span>
            </div>
          </div>
          <button class="btn-place-order" onclick="placeOrder()">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
  `;
}

function placeOrder() {
  alert("Order Placed Successfully");
}

function loadBagItemsObjects() {
  // bagItemObjects = [];
  // bagItems.map((id) =>
  //   bagItemObjects.push(items.find((item) => item.id == id))
  // );
  // console.log(bagItemObjects);
  // displayBagItems();

  // OR

  bagItemObjects = bagItems.map((id) => items.find((item) => item.id == id));
  console.log(bagItemObjects);
  displayBagItems();
  displayBagSummary();
  //here used above way becase ids are different formate in items and bagItems
  // let abc = items.filter((item) => bagItems.includes(parseInt(item.id)));
  // console.log(abc);
}

function displayBagItems() {
  let innerHTML = "";
  let containerElement = document.querySelector(".bag-items-container");
  bagItemObjects.forEach((item) => {
    innerHTML += generateItemHTML(item);
  });

  containerElement.innerHTML = innerHTML;
}

function generateItemHTML(item) {
  return `<div class="bag-item-container" key=${item.id} id=${item.id}>
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}" />
            </div>
            <div class="item-right-part">
              <div class="company">ADIDAS</div>
              <div class="item-name">
                ${item.item_name}
              </div>
              <div class="price-container">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick="removeItemFromBag(${item.id})">X</div>
          </div>`;
}

function removeItemFromBag(id) {
  //bagItems = bagItems.filter((item) => item != id); //also work this

  let index = bagItems.indexOf(id);
  bagItems.splice(index, 1);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIcon();
  loadBagItemsObjects();
}
