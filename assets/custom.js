// document.addEventListener("DOMContentLoaded", function () {
//   const snippopup = document.getElementById("customPopup");
//   const snipcloseBtn = document.querySelector(".popup-close");

//   if (!snippopup) return;

//   setTimeout(() => {
//     snippopup.style.display = "flex";
//     document.body.style.overflow = "hidden";
//   }, 5000);

//   snipcloseBtn.addEventListener("click", () => {
//     snippopup.style.display = "none";
//     document.body.style.overflow = "auto";
//   });

//   snippopup.addEventListener("click", (e) => {
//     if (e.target === snippopup) {
//       popup.style.display = "none";
//       document.body.style.overflow = "auto";
//     }
//   });
// });

//Sectionbasedd scripr
/* document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("editorPopup");
  if (!popup) return;

  const delay = popup.dataset.delay * 1000 || 5000;
  const closeBtn = popup.querySelector(".popup-close");

  setTimeout(() => {
    popup.style.display = "flex";
    document.body.style.overflow = "hidden";
  }, delay);

  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
    document.body.style.overflow = "auto";
  });

  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.style.display = "none";
      document.body.style.overflow = "auto";
    }
  });
}); */


// Blocked based script
document.addEventListener("DOMContentLoaded", function () {
  const popup = document.getElementById("popupBlocks");
  if (!popup) return;

  const delay = (popup.dataset.delay || 5) * 1000;
  const closeBtn = popup.querySelector(".popup-close");

  setTimeout(() => {
    popup.style.display = "flex";
    document.body.style.overflow = "hidden";
  }, delay);

  closeBtn.addEventListener("click", closePopup);
  popup.addEventListener("click", (e) => {
    if (e.target === popup) closePopup();
  });

  function closePopup() {
    popup.style.display = "none";
    document.body.style.overflow = "auto";
  }
});
