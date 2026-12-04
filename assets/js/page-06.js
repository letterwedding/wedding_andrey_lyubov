
    function initMobMenu() {
        $('#button').show();

        var as = []
        $.each(window.parent.allsections, function (k, v) {
            if (v.id == 165 || v.id == 210) {
                v.id = v.id + 1;
            } else {
                as[v.id] = v.title;
            }
        })
        var n = 0;
        $.each($('.sm-edit'), function (k, v) {
            var t = $(this).data('type');
            var title = as[t];

            if (!$(this).hasClass('sm-hidden')) {

                // if (t == 166) {
                //     title = $('[data-sm-text="OWN_TITLE"]').text();
                // }
                //
                // if (t == 210) {
                //     title = $('[data-sm-text="NEW_OWN_TITLE"]').text();
                // }
                title = '';
                if (n == 0) {
                    title = "\u041f\u0440\u0438\u0433\u043b\u0430\u0448\u0435\u043d\u0438\u0435";
                } else if ($(this).find('[data-sm-text^="LOCATION"]').length > 0) {
                    title = "\u041c\u0435\u0441\u0442\u043e \u043f\u0440\u043e\u0432\u0435\u0434\u0435\u043d\u0438\u044f"                } else if ($(this).find('[data-sm-text^="TIMING"]').length > 0) {
                    title = "\u0422\u0430\u0439\u043c\u0438\u043d\u0433"                } else if ($(this).find('[data-sm-text^="DRESSCODE"]').length > 0) {
                    title = "\u0414\u0440\u0435\u0441\u0441-\u043a\u043e\u0434"                } else if ($(this).find('[data-sm-text^="WISH"]').length > 0) {
                    title = "\u041f\u043e\u0436\u0435\u043b\u0430\u043d\u0438\u044f"                } else if ($(this).find('[data-sm-text^="CONTACT"]').length > 0) {
                    title = "\u041a\u043e\u043d\u0442\u0430\u043a\u0442\u044b"                } else if ($(this).find('[data-sm-text^="ANKETA"]').length > 0) {
                    title = "\u0410\u043d\u043a\u0435\u0442\u0430 \u0433\u043e\u0441\u0442\u044f"                }
                if (title != '') {
                    $('#mobmenu ul').append('<li data-sect=' + t + '>' + title + '</li>');
                }
                n++
            }
        })

        $('#mobmenu li').click(function () {
            var cid = $(this).attr('data-sect');
            window.parent.scrollToBlock(cid);
            console.log(typeof $('.sm-edit').attr('data-jsscroll'))
            if(typeof $('.sm-edit').attr('data-jsscroll') != 'undefined') {
                $('.sm-edit').toggleClass('jsScroll__scrolled', true)
            }
            $('#button').click();
        })
    }

    $('#button').click(function () {
        $('#icon').toggleClass('close');
        $('#mobmenu').toggleClass('active');
    })

    setTimeout(function () {
        if (window.localInvitation) {
            initMobMenu()
        }
    }, 1000)
    var isThrottled = false;
    var scrollTopPos_for_header = $(window).scrollTop();
    $(window).on('load scroll', function () {
        // console.log('scrolling')
        if (!isThrottled) {
            $('#button').toggleClass('fixed', $(window).scrollTop() <= scrollTopPos_for_header || $(window).scrollTop() <= 0);
            scrollTopPos_for_header = $(window).scrollTop();
            isThrottled = true;
            setTimeout(() => {
                isThrottled = false;
            }, 100);
        }
    })

