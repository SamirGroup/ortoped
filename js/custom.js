// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();


// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 1
        },
        1000: {
            items: 2
        }
    }
});



/** google_map js **/
function myMap() {
    var el = document.getElementById("googleMap");
    if (!el) return;
    var mapProp = {
        center: new google.maps.LatLng(41.2995, 69.2401),
        zoom: 16,
    };
    var map = new google.maps.Map(el, mapProp);
    new google.maps.Marker({ position: mapProp.center, map: map, title: 'MedOrto Klinikasi' });
}