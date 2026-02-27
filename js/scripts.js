/*!
* Start Bootstrap - Stylish Portfolio v6.0.6 (https://startbootstrap.com/theme/stylish-portfolio)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-stylish-portfolio/blob/master/LICENSE)
*/
window.addEventListener('DOMContentLoaded', event => {

    const sidebarWrapper = document.getElementById('sidebar-wrapper');
    let scrollToTopVisible = false;
    // Closes the sidebar menu
    const menuToggle = document.body.querySelector('.menu-toggle');
    menuToggle.addEventListener('click', event => {
        event.preventDefault();
        sidebarWrapper.classList.toggle('active');
        _toggleMenuIcon();
        menuToggle.classList.toggle('active');
    })

    // Closes responsive menu when a scroll trigger link is clicked
    var scrollTriggerList = [].slice.call(document.querySelectorAll('#sidebar-wrapper .js-scroll-trigger'));
    scrollTriggerList.map(scrollTrigger => {
        scrollTrigger.addEventListener('click', () => {
            sidebarWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            _toggleMenuIcon();
        })
    });

    function _toggleMenuIcon() {
        const menuToggleBars = document.body.querySelector('.menu-toggle > .fa-bars');
        const menuToggleTimes = document.body.querySelector('.menu-toggle > .fa-xmark');
        if (menuToggleBars) {
            menuToggleBars.classList.remove('fa-bars');
            menuToggleBars.classList.add('fa-xmark');
        }
        if (menuToggleTimes) {
            menuToggleTimes.classList.remove('fa-xmark');
            menuToggleTimes.classList.add('fa-bars');
        }
    }

    // Scroll to top button appear
    document.addEventListener('scroll', () => {
        const scrollToTop = document.body.querySelector('.scroll-to-top');
        if (document.documentElement.scrollTop > 100) {
            if (!scrollToTopVisible) {
                fadeIn(scrollToTop);
                scrollToTopVisible = true;
            }
        } else {
            if (scrollToTopVisible) {
                fadeOut(scrollToTop);
                scrollToTopVisible = false;
            }
        }
    })
})

function fadeOut(el) {
    el.style.opacity = 1;
    (function fade() {
        if ((el.style.opacity -= .1) < 0) {
            el.style.display = "none";
        } else {
            requestAnimationFrame(fade);
        }
    })();
};

function fadeIn(el, display) {
    el.style.opacity = 0;
    el.style.display = display || "block";
    (function fade() {
        var val = parseFloat(el.style.opacity);
        if (!((val += .1) > 1)) {
            el.style.opacity = val;
            requestAnimationFrame(fade);
        }
    })();
};



var map = L.map('map').setView([43.6, 2.5], 7);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);


function styleOccitanie() {
    return {
        color: "#8C6884",
        weight: 2,
        fillColor: "#E8AFAF",
        fillOpacity: 0.25
    };
}

function highlightFeature(e) {
    var layer = e.target;
    layer.setStyle({ weight: 4, fillOpacity: 0.45 });
    layer.bringToFront();
}

function resetHighlight(e) {
    geojson.resetStyle(e.target);
}

function onEachFeature(feature, layer) {
    layer.on({ mouseover: highlightFeature, mouseout: resetHighlight });
    layer.bindPopup("<b>Zone de mobilité</b><br>Région Occitanie");
}

var geojson;
fetch("js/data/region-occitanie.geojson")
    .then(res => res.json())
    .then(data => {
        geojson = L.geoJSON(data, { style: styleOccitanie, onEachFeature: onEachFeature }).addTo(map);
        map.fitBounds(geojson.getBounds());
    })
    .catch(err => console.error("Erreur chargement GeoJSON :", err));


var points_carte = [
    { 
        coords: [43.21287415148574, 2.298007155182937], 
        titre: "Stage – Gestion et Visualisation de Données", 
        lieu: "Carcassonne", 
        mission: "Analyse et préparation de données dans PostgreSQL, développement d’une interface interactive R Shiny avec filtres dynamiques, création de dashboards (cartes Leaflet et graphiques ggplot2), automatisation de rapports PDF avec R Markdown, et travail collaboratif sur GitHub avec une équipe internationale.", 
        date: "avril 2024 - juin 2024",
        rapport: "assets/pdf/rapport_stage_comelec.pdf", 
        type: "stage" 
    },
    { 
        coords:[43.63886729406511, 3.864135700942693], 
        titre: "Stage – Data Visualization & BI avec R Shiny", 
        lieu: "Montpellier", 
        mission: "Centralisation et automatisation des données du service via SQL, développement d’un site web interne pour la saisie et le suivi des prestations, et création de dashboards interactifs pour l’analyse des KPI.", 
        date: "avril 2024 - juillet 2024",
        rapport: "assets/pdf/rapport_stage_cnrs.pdf", 
        type: "stage" },
    { 
        coords:[43.212761632540335, 2.3477166263466374], 
        titre: "BUT Science des données", 
        lieu: "Carcassonne", 
        mission: "Acquisition de compétences en science des données, incluant l’analyse et la visualisation de données, la manipulation de bases SQL et la création d’outils interactifs pour l’exploitation des données.",
        date: "septembre 2022 - juillet 2025",
        rapport: "assets/pdf/but_competences.pdf", 
        type: "etudes" 
    },
    { 
        coords:[43.57655427529963, 1.4020664263619118], 
        titre: "Master Géomatique", 
        lieu: "Toulouse", 
        date: "commencé en septembre 2025",
        mission: "Approfondissement des compétences en géomatique dans le Master SIGMA à Toulouse Jean Jaurès, incluant la gestion et l’analyse de données géospatiales, la conception de cartes et de visualisations interactives, l’utilisation avancée d’outils SIG et la mise en œuvre de méthodes d’analyse spatiale pour des projets concrets.", 
        rapport: "assets/pdf/master_competences.pdf", 
        type: "etudes" 
    }
];

var entrepriseIcon = L.icon({
    iconUrl: 'assets/img/pin-travail.png',
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40]
});

var ecoleIcon = L.icon({
    iconUrl: 'assets/img/pin-ecole.png',
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40]
});

points_carte.forEach(function(p){
    var icon = (p.type === "stage") ? entrepriseIcon : ecoleIcon;

    var popupHTML = `<b>${p.titre}</b><br/>${p.lieu}, ${p.date}<br/><br/>${p.mission}`;
    if(p.rapport) {
        popupHTML += `<br><br>
            <a href="${p.rapport}" target="_blank" style="
                display:inline-block;
                padding:5px 10px;
                background-color:#8C6884;
                color:white;
                border-radius:5px;
                text-decoration:none;
                font-size:14px;">
                En savoir plus
            </a>`;
    }

    L.marker(p.coords, {icon: icon}).addTo(map).bindPopup(popupHTML);
});