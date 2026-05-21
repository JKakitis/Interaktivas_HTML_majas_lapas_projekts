// Slaidera teksti

const slaidi = [
    "Pirmā bilde",
    "Otrā bilde",
    "Trešā bilde"
];

let pasreizejaisSlaids = 0;

const slaidaTeksts = document.getElementById("slaidaTeksts");

const nakamaPoga = document.getElementById("nakamaPoga");

const ieprieksejaPoga = document.getElementById("ieprieksejaPoga");

// Nākamais slaids

nakamaPoga.addEventListener("click", function () {

    pasreizejaisSlaids++;

    if (pasreizejaisSlaids >= slaidi.length) {
        pasreizejaisSlaids = 0;
    }

    slaidaTeksts.textContent = slaidi[pasreizejaisSlaids];

});

// Iepriekšējais slaids

ieprieksejaPoga.addEventListener("click", function () {

    pasreizejaisSlaids--;

    if (pasreizejaisSlaids < 0) {
        pasreizejaisSlaids = slaidi.length - 1;
    }

    slaidaTeksts.textContent = slaidi[pasreizejaisSlaids];

});