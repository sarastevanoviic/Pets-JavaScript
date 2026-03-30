document.addEventListener("DOMContentLoaded", function() {


    const slikeZivotinja = document.querySelectorAll('.udomi-img');
    slikeZivotinja.forEach(img => {
        img.style.transition = "transform 0.3s ease";
        img.addEventListener('mouseenter', () => {
            img.style.transform = "scale(1.08)";
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = "scale(1)";
        });
    });

    const kvizDugme = document.querySelector('#kviz a');
    if (kvizDugme) {
        kvizDugme.addEventListener('mouseenter', () => {
            kvizDugme.style.filter = "brightness(1.1)";
        });
        kvizDugme.addEventListener('mouseleave', () => {
            kvizDugme.style.filter = "brightness(1)";
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {

    const kartice = document.querySelectorAll('.card');
    
    kartice.forEach(kartica => {
        kartica.style.transition = "transform 0.3s ease, box-shadow 0.3s ease";
        
        kartica.addEventListener('mouseenter', () => {
            kartica.style.transform = "translateY(-10px)";
            kartica.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
        });

        kartica.addEventListener('mouseleave', () => {
            kartica.style.transform = "translateY(0)";
            kartica.style.boxShadow = "none";
        });
    });


    const dogModal = document.getElementById('dogModal');
    if (dogModal) {
        dogModal.addEventListener('show.bs.modal', event => {
            const button = event.relatedTarget;
            
            const ime = button.getAttribute('data-ime');
            const opis = button.getAttribute('data-opis');
            const slika = button.getAttribute('data-slika');

            const modalTitle = dogModal.querySelector('.modal-title');
            const modalBodyImg = dogModal.querySelector('#modalImg');
            const modalBodyDesc = dogModal.querySelector('#modalDesc');

            if (modalTitle) modalTitle.textContent = ime;
            if (modalBodyImg) modalBodyImg.src = slika;
            if (modalBodyDesc) modalBodyDesc.textContent = opis;
        });
    }


    const promoTitle = document.querySelector('.promo-title');
    if (promoTitle) {
        const tekst = promoTitle.innerText;
        promoTitle.innerText = '';
        let i = 0;
        function kucaj() {
            if (i < tekst.length) {
                promoTitle.append(tekst.charAt(i));
                i++;
                setTimeout(kucaj, 70);
            }
        }
        kucaj();
    }
});

document.addEventListener('DOMContentLoaded', function() {


    const brojevi = document.querySelectorAll('h3.fw-bold');
    
    brojevi.forEach(broj => {
        const cilj = parseInt(broj.innerText); 
        if (!isNaN(cilj)) {
            let trenutni = 0;
            const brzina = cilj / 50; 

            const updateBroj = () => {
                if (trenutni < cilj) {
                    trenutni += Math.ceil(brzina);
                    broj.innerText = trenutni + (cilj === 500 ? "+" : "%");
                    setTimeout(updateBroj, 30);
                } else {
                    broj.innerText = cilj + (cilj === 500 ? "+" : "%");
                }
            };
            updateBroj();
        }
    });

    const stubovi = document.querySelectorAll('.card');
    
    stubovi.forEach(stub => {
        stub.style.transition = "all 0.3s ease";
        const ikona = stub.querySelector('i');

        stub.addEventListener('mouseenter', () => {
            stub.style.transform = "translateY(-10px)";
            stub.style.boxShadow = "0 15px 30px rgba(0,0,0,0.1)";
            if (ikona) ikona.style.transform = "scale(1.2)";
            if (ikona) ikona.style.transition = "0.3s";
        });

        stub.addEventListener('mouseleave', () => {
            stub.style.transform = "translateY(0)";
            stub.style.boxShadow = "none";
            if (ikona) ikona.style.transform = "scale(1)";
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {

    
    const kontaktDugme = document.querySelector('button[type="submit"]');

    if (kontaktDugme) {
        
        kontaktDugme.style.transition = "all 0.3s ease";

        
        kontaktDugme.addEventListener('mouseenter', () => {
            kontaktDugme.style.transform = "scale(1.05)"; 
            kontaktDugme.style.backgroundColor = "#ff4d94"; 
            kontaktDugme.style.boxShadow = "0 4px 15px rgba(255, 102, 163, 0.4)"; 
        });

        
        kontaktDugme.addEventListener('mouseleave', () => {
            kontaktDugme.style.transform = "scale(1)"; 
            kontaktDugme.style.backgroundColor = "#ff66a3"; 
            kontaktDugme.style.boxShadow = "none"; 
        });
    }

});