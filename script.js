// O‘yin sozlamalari
const MAKS_URINISH = 7;

// O‘yin holati
let yashirin = 0;      // kompyuter o‘ylagan son
let urinishlar = 0;    // nechta urinish ishlatildi
let tugadi = false;    // o‘yin tugadimi?

// Elementlarni topib olamiz
let taxminInput = document.getElementById("taxmin");
let tekshirTugma = document.getElementById("tekshirTugma");
let maslahat = document.getElementById("maslahat");
let urinishMatn = document.getElementById("urinish");
let doiralarBlok = document.getElementById("doiralar");

// Maslahat matni va rangini o‘rnatish (klass: sariq, yashil, qizil yoki bo‘sh)
function maslahatYoz(matn, klass) {
    maslahat.textContent = matn;
    maslahat.className = klass;
}

// Urinishlar hisobini ekranda yangilash
function hisobniYangila() {
    urinishMatn.textContent = "Urinish: " + urinishlar + " / " + MAKS_URINISH;
}

// O‘yinni tugatish: input va tugmani o‘chirib qo‘yish
function oyinniTugat() {
    tugadi = true;
    taxminInput.disabled = true;
    tekshirTugma.disabled = true;
}

// 1. Yangi o‘yinni boshlash (sahifa ochilganda va "Qayta boshlash" bosilganda)
function boshlash() {
    // 1 dan 100 gacha tasodifiy son
    yashirin = Math.floor(Math.random() * 100) + 1;
    urinishlar = 0;
    tugadi = false;

    // Input va tugmani yoqamiz, tozalaymiz
    taxminInput.disabled = false;
    tekshirTugma.disabled = false;
    taxminInput.value = "";
    taxminInput.focus();

    // 7 ta doirani yangidan yaratamiz
    doiralarBlok.innerHTML = "";
    for (let i = 0; i < MAKS_URINISH; i++) {
        let doira = document.createElement("div");
        doira.className = "doira";
        doiralarBlok.appendChild(doira);
    }

    maslahatYoz("Taxminingizni kiriting.", "");
    hisobniYangila();

    // Sinash uchun: yashirin son Console da ko‘rinadi (F12)
    console.log("Yashirin son:", yashirin);
}

// 2. Taxminni tekshirish
function tekshirish() {
    if (tugadi) {
        return;
    }

    let taxmin = Number(taxminInput.value);

    // Noto‘g‘ri kiritish: urinish hisoblanmaydi
    if (taxminInput.value === "" || taxmin < 1 || taxmin > 100) {
        maslahatYoz("1 dan 100 gacha son kiriting!", "qizil");
        return;
    }

    // Urinishni hisoblaymiz va doirani bo‘yaymiz
    urinishlar = urinishlar + 1;
    doiralarBlok.children[urinishlar - 1].classList.add("ishlatilgan");
    hisobniYangila();

    if (taxmin === yashirin) {
        // Topdi
        maslahatYoz("Topdingiz! Son: " + yashirin + " (" + urinishlar + " urinishda)", "yashil");
        oyinniTugat();
    } else if (urinishlar >= MAKS_URINISH) {
        // Urinishlar tugadi
        maslahatYoz("Yutqazdingiz! Yashirin son: " + yashirin, "qizil");
        oyinniTugat();
    } else if (taxmin < yashirin) {
        maslahatYoz("Kattaroq son kiriting!", "sariq");
    } else {
        maslahatYoz("Kichikroq son kiriting!", "sariq");
    }

    // Keyingi taxmin uchun inputni tozalaymiz
    taxminInput.value = "";
    taxminInput.focus();
}

// Sahifa ochilganda o‘yin avtomatik boshlanadi
boshlash();
