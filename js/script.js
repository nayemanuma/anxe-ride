$(window).on('scroll', function() {
    if ($(window).scrollTop() > 50) {
        $('.main-header').css({
            'background': 'rgba(10, 10, 10, 0.95)',
            'padding': '15px 0',
            'border-bottom': '1px solid #333'
        });
    } else {
        $('.main-header').css({
            'background': 'transparent',
            'padding': '25px 0',
            'border-bottom': 'none'
        });
    }
});

// Adding a subtle animation to the hero text
$(document).ready(function() {
    $('.hero-content h1').hide().fadeIn(1500);
});
$(document).ready(function() {
    // Counter Animation Logic
    let a = 0;
    $(window).scroll(function() {
        let oTop = $('#counters').offset().top - window.innerHeight;
        if (a == 0 && $(window).scrollTop() > oTop) {
            $('.counter').each(function() {
                let $this = $(this),
                    countTo = $this.attr('data-target');
                $({
                    countNum: $this.text()
                }).animate({
                        countNum: countTo
                    },
                    {
                        duration: 2500,
                        easing: 'swing',
                        step: function() {
                            $this.text(Math.floor(this.countNum));
                        },
                        complete: function() {
                            $this.text(this.countNum + "+");
                        }
                    });
            });
            a = 1;
        }
    });
});