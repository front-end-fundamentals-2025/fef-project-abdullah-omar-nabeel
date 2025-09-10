const mainImg = document.getElementById("mainimg");

const thumbnails = document.querySelectorAll(".thumbnails img");

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    mainImg.src = thumbnail.src;

    thumbnails.forEach((img) => img.classList.remove("active"));
    thumbnail.classList.add("active");
  });
});
