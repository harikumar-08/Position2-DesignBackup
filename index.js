$(document).ready(function(){

    $(".owl-carousel").owlCarousel({
        center:true,
        loop:true,
        items:3,
        margin:20,
        nav:true,
        dots:false,
        stagePadding:100,
        navText:[
            "❮",
            "❯"
        ],
        responsive:{
            0:{
                items:1,
                stagePadding:50
            },

            768:{
                items:1,
                stagePadding:50
            },

            1200:{
                items:2,
                stagePadding:100
            }
        }
    });
});