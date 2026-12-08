let son = 0;
let liked = false;

function like() {
  if (liked == false) {
    son++;
    document.getElementById("heart").innerText = "❤️";
    liked = true;
  } else {
    son--;
    document.getElementById("heart").innerText = "🤍";
    liked = false;
  }

  document.getElementById("count").innerText = son;
}


    function yashirish() {
       let matn = document.getElementById("matn");
       let btn = document.getElementById("matnBtn");

if (matn.classList.contains("hidden")) {
 matn.classList.remove("hidden");
btn.innerText = "Yashirish";

 } else {
matn.classList.add("hidden");
 btn.innerText = "Ko'rsatish";

   }
 }

 let rasmlar = [

    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWFElP48cdVeo_ibb8vFotGJ8GeOA8YdsPnpBFlaM4Eg&s=10",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600"

 ];

 function rasmAlmashtir(index) {
    document.getElementById("rasm").src = rasmlar[index];
    document.getElementById("rasmNomi").innerText =
      (index + 1) + "-rasm";

  }


let dark = false;

 function darkMode() {
   let body = document.getElementById("body");
   let cards = document.querySelectorAll(".card");

   if (dark == false) {
    body.classList.remove("bg-purple-50", "text-gray-900");
    body.classList.add("bg-gray-900", "text-white");

    cards.forEach(function(card) {
     card.classList.remove("bg-white");
     card.classList.add("bg-gray-800");

 });

 dark = true;

} else {
    body.classList.remove("bg-gray-900", "text-white");
    body.classList.add("bg-purple-50", "text-gray-900");
    cards.forEach(function(card) {
    card.classList.remove("bg-gray-800");
    card.classList.add("bg-white");

  });

    dark = false;

}
  }