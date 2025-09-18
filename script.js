const mainImg = document.getElementById("mainimg");

const thumbnails = document.querySelectorAll(".thumbnails img");

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    mainImg.src = thumbnail.src;

    thumbnails.forEach((img) => img.classList.remove("active"));
    thumbnail.classList.add("active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const addToCartBtn = document.querySelector(".addtocart");

  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const name = document.querySelector(".info h1").innerText;

      localStorage.setItem(name + "InCart", "true");

      alert(name + " added to cart!");
    });
  }

  const cartItems = document.querySelectorAll(".item");
  const totalPriceEl = document.querySelector(".totalprice");
  const deliveryFee = 20;
  const deliveryEl = document.querySelector(".fee");

  if (cartItems.length > 0) {
    function updateCart() {
      let deliveryTotal = 0;
      let subtotal = 0;

      cartItems.forEach((item) => {
        const name = item.querySelector(".itemname").innerText;
        const priceText = item
          .querySelector(".price")
          .innerText.replace("$", "");
        const price = parseFloat(priceText);

        if (localStorage.getItem(name + "InCart") === "true") {
          item.style.display = "flex";
          subtotal += price;
          deliveryTotal += deliveryFee;
        } else {
          item.style.display = "none";
        }

        const removeBtn = item.querySelector(".remove");
        removeBtn.addEventListener("click", (e) => {
          e.preventDefault();
          localStorage.removeItem(name + "InCart");
          updateCart();
        });
      });

      deliveryEl.innerText = "Delivery: $" + deliveryTotal;
      totalPriceEl.innerText = "$" + (subtotal + deliveryTotal);
    }

    updateCart();
  }
});

// Made the image stuff on product page with the help of my friend Abdulmalek Al-Otaibi and this youtube video: https://youtu.be/9HcxHDS2w1s?si=Vjp7K9K4zH6t5bxT
// Shopping cart functionality was made with help from my friend Abdulmalek Al-Otaibi
