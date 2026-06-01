let inventory = JSON.parse(
 localStorage.getItem("inventory")
) || [];

const radarModal =
document.getElementById("radarModal");

const puzzleModal =
document.getElementById("puzzleModal");

const treasureModal =
document.getElementById("treasureModal");

const detectTreasure =
document.getElementById("detectTreasure");

const openPuzzle =
document.getElementById("openPuzzle");

const solvePuzzle =
document.getElementById("solvePuzzle");

detectTreasure.addEventListener(
"click",
() => {

radarModal.classList.remove("hidden");

}
);

openPuzzle.addEventListener(
"click",
() => {

radarModal.classList.add("hidden");

puzzleModal.classList.remove("hidden");

}
);

solvePuzzle.addEventListener(
"click",
() => {

const answer =
document
.getElementById("answer")
.value
.trim()
.toUpperCase();

if(answer === "STOG"){

puzzleModal.classList.add("hidden");

treasureModal.classList.remove("hidden");

}else{

alert(
"Código incorreto. Tente novamente."
);

}

}
);


const inventoryModal =
document.getElementById(
"inventoryModal"
);

const inventoryButton =
document.querySelector(
".inventory-btn"
);

const closeInventory =
document.getElementById(
"closeInventory"
);

inventoryButton.addEventListener(
"click",
() => {

inventoryModal
.classList.remove("hidden");

}
);

closeInventory.addEventListener(
"click",
() => {

inventoryModal
.classList.add("hidden");

}
);

const map = L.map('map', {
 zoomControl:false
}).setView(
 [-8.0476, -34.8770],
 15
);

L.tileLayer(
'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
{
 maxZoom:20,
 subdomains:'abcd'
}
).addTo(map);


const playerIcon = L.divIcon({

 html:`
   <div class="player-marker"></div>
 `,

 className:''
});

const playerMarker = L.marker(
 [-8.0476,-34.8770],
 {icon:playerIcon}
).addTo(map);


const treasure = L.marker(
 [-8.0490,-34.8760]
).addTo(map);

treasure.on("click",()=>{

 radarModal.classList.remove(
  "hidden"
 );

});


L.circle(
 [-8.0490,-34.8760],
 {
   radius:250,
   color:"#00ffc8",
   fillColor:"#00ffc8",
   fillOpacity:0.15
 }
).addTo(map);


navigator.geolocation.getCurrentPosition(
(position)=>{

 const lat =
 position.coords.latitude;

 const lng =
 position.coords.longitude;

 map.setView(
   [lat,lng],
   17
 );

}
);


if(answer === "STOG"){

 inventory.push({

  id:Date.now(),

  name:"Relíquia Antiga",

  rarity:"Lendário"

 });

 localStorage.setItem(
  "inventory",
  JSON.stringify(inventory)
 );

 puzzleModal.classList.add("hidden");

 treasureModal.classList.remove("hidden");

}


const zones = [

{
 name:"Zona Histórica",
 lat:-8.0490,
 lng:-34.8760,
 radius:250
}

];


function checkZones(lat,lng){

 zones.forEach(zone=>{

  const distance =
   map.distance(
    [lat,lng],
    [zone.lat,zone.lng]
   );

  if(distance <= zone.radius){

   radarModal.classList.remove(
    "hidden"
   );

  }

 });

}