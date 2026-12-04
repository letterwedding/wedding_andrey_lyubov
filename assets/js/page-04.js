$(function () {
    if (window.localInvitation) $('body').addClass('opener-active');
    else $('body').addClass('curtains-opened');
    $('.sm-opener').one('click', function () {
        $('.sm-opener').addClass('active');
        if (typeof playAudio === 'function') playAudio();
        setTimeout(function () {
            $('body').removeClass('opener-active').addClass('curtains');
            setTimeout(function () {
                $('body').removeClass('curtains').addClass('curtains-opened');
            }, 2000);
        }, 2000);
    });
});
