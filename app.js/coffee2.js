var Swiper = new Swiper(".mySwiper",{
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay:2500, 
        disableInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    }
});