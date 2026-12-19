const $ = document;

// show profile icon menu
const profileIcon = $.querySelector(".profile_icon");
const profileMenu = $.querySelector(".profile_menu");

// hero gallery slider
const heroGallery = $.querySelector(".chocolate__gallery");
const galleryItems = Array.from(heroGallery.querySelectorAll(".gallery-item"));

// hero info boxes
const galleryInfoBox = $.querySelector(".chocolate-info-boxes");
const infoBoxes = Array.from(galleryInfoBox.querySelectorAll(".info-box"));

// hero info boxes indicators
const indicators = $.getElementsByClassName("indicator");

// add product to cart
const numOfProductsInCart = $.querySelector("product-number");
const numWrapper = $.querySelector("product-in-cart");
const addProductsBtn = Array.from(galleryInfoBox.querySelectorAll(".add-to-cart-button"));





// ============================================================================
// show profile icon menu
function showAccountMenu () {
    profileMenu.classList.toggle("active");
};


// hero gallery slider
function gallerySlider() {
    const firstItem = galleryItems.shift();
    heroGallery.appendChild(firstItem);
    galleryItems.push(firstItem);
};
setInterval(gallerySlider, 5000);


// hero info boxes
let indicatorCount = 3;
function infoBoxSlider() {
    indicators[indicatorCount].classList.remove("active");
    infoBoxes[1].classList.remove("active");
    const firstItem = infoBoxes.shift();
    galleryInfoBox.appendChild(firstItem);
    infoBoxes[1].classList.add("active");
    infoBoxes.push(firstItem);
    indicatorCount++;
    if (indicatorCount >= indicators.length) {
        indicatorCount = 0;
    };
    indicators[indicatorCount].classList.add("active");
};
setInterval(infoBoxSlider, 5000);


// add product to cart
let cartProductsCount = 0;
function addToCartBtn () {
    console.log("clicked!");
    numWrapper.style.display = "flex";
    console.log("flex");
    cartProductsCount++;
    console.log(cartProductsCount);
    numOfProductsInCart.textContent = cartProductsCount;
};




// ============================================================================
// show profile icon menu
profileIcon.addEventListener("click", showAccountMenu);
$.addEventListener("click", function(event) {
    if (
        !profileIcon.contains(event.target) &&
        !profileMenu.contains(event.target)
    ) {
        profileMenu.classList.remove("active");
    }
});


// add product to cart
addProductsBtn.addEventListener("click", addToCartBtn);