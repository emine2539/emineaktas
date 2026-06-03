
function sepeteUrunEkle(urunId) {
    
    localStorage.setItem("sepet_aktif_urun", urunId);
    
    localStorage.setItem("adet_" + urunId, 1);
    
    window.location.href = "sepet.html";
}


function sepetiYenile() {
    const aktifUrun = localStorage.getItem("sepet_aktif_urun");
    
    
    const urunler = ["kolye", "kupe", "yuzuk"];
    urunler.forEach(urun => {
        const urunSatiri = document.getElementById("satir-" + urun);
        if (urunSatiri) urunSatiri.style.display = "none";
    });

    
    if (aktifUrun) {
        const aktifSatir = document.getElementById("satir-" + aktifUrun);
        if (aktifSatir) {
            aktifSatir.style.display = "flex"; // Sadece eklenen ürünü görünür yap
            
            
            let adet = parseInt(localStorage.getItem("adet_" + aktifUrun)) || 1;
            document.getElementById("adet-" + aktifUrun).innerText = adet;
            
            
            let birimFiyat = parseInt(document.getElementById("fiyat-" + aktifUrun).getAttribute("data-fiyat"));
            let toplamUrunFiyati = adet * birimFiyat;
            
            
            document.getElementById("toplam-" + aktifUrun).innerText = toplamUrunFiyati + " TL";
            document.getElementById("genel-toplam").innerText = toplamUrunFiyati + " TL";
        }
    } else {
    
        document.getElementById("genel-toplam").innerText = "0 TL";
    }
}

function adetDegistir(urunId, miktar) {
    let mevcutAdet = parseInt(localStorage.getItem("adet_" + urunId)) || 1;
    mevcutAdet += miktar;
    
    if (mevcutAdet < 1) {
        
        localStorage.removeItem("sepet_aktif_urun");
        localStorage.removeItem("adet_" + urunId);
        window.location.reload();
    } else {
        localStorage.setItem("adet_" + urunId, mevcutAdet);
        sepetiYenile(); 
    }
}

if (window.location.pathname.includes("sepet.html")) {
    window.onload = sepetiYenile;
}