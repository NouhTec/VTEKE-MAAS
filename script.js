
function getWorkDays(month, year){

let count = 0;
let date = new Date(year, month-1, 1);

while(date.getMonth() === month-1){

let day = date.getDay();

if(day !== 0 && day !== 6){
count++;
}

date.setDate(date.getDate()+1);
}

return count;
}

function hesapla(){

let net = Number(document.getElementById("netMaas").value);

let yemek = Number(document.getElementById("yemek").value);
let yol = Number(document.getElementById("yol").value);

let fazlaGun = Number(document.getElementById("fazlaGun").value);
let fazlaSaat = Number(document.getElementById("fazlaSaat").value);

let devGun = Number(document.getElementById("devGun").value);
let devSaat = Number(document.getElementById("devSaat").value);

let tatil = Number(document.getElementById("tatil").value);

let ay = Number(document.getElementById("ay").value);
let yil = Number(document.getElementById("yil").value);

let gunUcret = net / 30;
let saatUcret = gunUcret / 9.5;

let calismaGun = getWorkDays(ay, yil);

let gelenGun = calismaGun - devGun;

let fazlaSaatToplam = fazlaSaat + (fazlaGun * 9);

let fazlaUcret = fazlaSaatToplam * saatUcret * 1.5;

let yemekToplam = gelenGun * yemek;
let yolToplam = gelenGun * yol;

let devGunKesinti = devGun * gunUcret;
let devSaatKesinti = devSaat * saatUcret;

let kesinti = devGunKesinti + devSaatKesinti;

let toplam = net + fazlaUcret + yemekToplam + yolToplam - kesinti;

document.getElementById("sonuc").innerHTML = `
Net Maaş: ${net.toFixed(2)} TL<br>
Günlük Ücret: ${gunUcret.toFixed(2)} TL<br>
Saatlik Ücret: ${saatUcret.toFixed(2)} TL<br>
Çalışma Gün: ${calismaGun}<br>
Gelen Gün: ${gelenGun}<br>
Fazla Mesai Saat: ${fazlaSaatToplam}<br>
Fazla Mesai Ücreti: ${fazlaUcret.toFixed(2)} TL<br>
Yemek Toplam: ${yemekToplam.toFixed(2)} TL<br>
Yol Toplam: ${yolToplam.toFixed(2)} TL<br>
Kesinti: ${kesinti.toFixed(2)} TL<br>
<hr>
<b>Toplam Maaş: ${toplam.toFixed(2)} TL</b>
`;

}

function pdf(){

const { jsPDF } = window.jspdf;

let doc = new jsPDF();

let text = document.getElementById("sonuc").innerText;

doc.text(text,10,10);

doc.save("maas-raporu.pdf");

}
