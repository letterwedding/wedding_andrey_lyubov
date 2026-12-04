
            var s3Url = 'https://s3.twcstorage.ru/9395bdda-448e-479c-90fe-cbc3fabe028d';
            if (false)
            {
                alert('no way!');
                window.location.href = window.location.origin;
            }
            else {
                var osections;
                var cursect = '';
                                var project = "dc803a659fdc70b3cc6da7bca0f23ca0";
                                var own_timer;
                var loadedAll = false;


                function initAll(){
                    $.each($('.slick-initialized'),function(){
                        $(this).slick("unslick");
                    })

                    setTimeout(function () {
                        if( window.localInvitation) {
                            $.each(parent.offsections,function(k,v){
                                $('.sm-edit[data-type="'+(v + 1)+'"]').toggleClass('sm-hidden',true);
                            })
                                                        var viewer = '';
                            if($('[data-sm-text="ANKETA_ANSWER1"]').parents('.sm-edit').hasClass('sm-hidden'))
                            {
                                $('.sm-data__confirm-btn, .scrollto, [data-src="#sm-mod"], .sm-open-modal, .open-modal, #open-modal-form').toggleClass('sm-hidden',true);
                            }
                            $('html').addClass('animating');
                                                        $('body').toggleClass('sm-editor_preview', false);
                                                        const jsScroll = jsScrollAnimations();
                            jsScroll.init();
                            
                            setTimeout(function () {
                                $('body').toggleClass('sm-loader', false);
                            }, 500);
                        }
                        else
                        {
                            $('body').toggleClass('sm-loader', false);
                        }

                        var parent2 = window.parent.document;
                        $(parent2).find('.ct-device_switcher').toggleClass('ct-hidden', false);

                        Fancybox.bind('[data-fancybox]', {
                                touch: true,
                                closeBtn: true,
                                Thumbs: false,
                                caption: false,
                                autoScale: true,
                                on : {
                                    "reveal": (fancybox) => {
                                        var slides = fancybox.carousel.slides;
                                        $.each(slides,function(k,v){
                                            $(v.el).toggleClass('sm-grayscale',$(v.thumbEl).hasClass('sm-grayscale'))
                                        })
                                    },
                                }
                            }
                        );
                    }, 500)

                    console.log('StartAll from tloader')
                    startAll();

                                        var sending = false;
                    if ($('[data-sm-anketa-send]').length > 0) {
                        if ($('[data-sm-anketa-name]').length > 1) {
                            $('[data-sm-anketa-name]').on('input', function () {
                                var that = $(this);
                                $.each($('[data-sm-anketa-name]'), function () {
                                    if ($(this) != that) {
                                        $(this).val(that.val())
                                    }
                                })
                            })

                            $('[data-answer]').on('change', function () {
                                var that = $(this);

                                $.each($('[data-answer]'), function () {
                                    if ($(this).attr('value') == that.attr('value')) {
                                        $(this).attr('checked', true);
                                    } else {
                                        $(this).attr('checked', false);
                                    }
                                })
                            })

                            $('[data-sm-anketa-company]').on('input', function () {
                                var that = $(this);
                                $.each($('[data-sm-anketa-company]'), function () {
                                    if ($(this) != that) {
                                        $(this).val(that.val())
                                    }
                                })
                            })
                        }
                        $('[data-sm-anketa-send]').click(function (e) {
                            if(1!=0){
                                sending = true;
                                e.preventDefault();
                                thankYou();
                            }
                            if (!sending) {
                                e.preventDefault();

                                var name = $('[data-sm-anketa-name]').val()
                                var company = $('input[data-sm-anketa-company]').val()

                                var tcompany = $('textarea[data-sm-anketa-company]').val()
                                var answer = 0;
                                var elem = $('[data-answer]')[0].tagName.toLowerCase();


                                if (tcompany != '' && $('textarea[data-sm-anketa-company]').length > 0) {
                                    company = tcompany;
                                }

                                var alc = []
                                $.each($('input[name="alco[]"]:checked'), function () {
                                    alc.push($(this).val());
                                });

                                if (elem == 'input') {
                                    answer = $('[data-answer]:checked').val();
                                } else if (elem == 'p') {
                                    answer = $('[data-answer].active').attr('data-answer');
                                }

                                var addq = $('[data-sm-anketa][data-forq]')
                                var quest = {};

                                if (addq.length > 0) {
                                    $.each(addq, function (k, v) {
                                        var qid = $(this).attr('data-forq');
                                        if (!quest["" + qid] || typeof (quest["" + qid]) == 'undefined') {
                                            quest["" + qid] = [];
                                        }

                                        if ($('input[name="' + qid + '"]').length > 0) {
                                            quest["" + qid] = '';
                                            $.each($('input[name="' + qid + '"]'), function () {
                                                if ($(this).val() != '') {
                                                    quest["" + qid] = $(this).val();
                                                }
                                            })

                                        } else {
                                            $.each($('input[name="' + qid + '[]"]:checked'), function () {
                                                if ($.inArray($(this).val(), quest["" + qid]) === -1) {
                                                    quest["" + qid].push($(this).val());
                                                }
                                            })
                                        }
                                    })
                                }

                                if (name != '' && answer > 0) {
                                    sending = true;

                                    console.log('answer')
                                    console.log(answer)
                                    console.log(project)
                                    console.log(name)
                                    console.log(company)
                                    console.log(JSON.stringify(alc))
                                    console.log(quest);
                                    $.post('/sitemaker/ajax_alpha.php', {
                                        action: 'answer',
                                        answer: answer,
                                        project: project,
                                        data: name,
                                        company: company,
                                        alco: JSON.stringify(alc),
                                        quest: quest
                                    }, function (data) {
                                        console.log(data)
                                    })
                                    thankYou();
                                }

                                return false;
                            }
                        })
                    }
                                    }

                function ownUnSlick() {
                    console.log('unslicking');
                    $('.sm-own_wrapper-img.slick-initialized').slick('unslick')
                }

                var own_timer;



                function ownSlick() { // Сюда надо вкорячить data-section проверку
                    clearTimeout(own_timer);
                    own_timer = setTimeout(function () {
                        $.each($('.sm-own_wrapper-img'), function () {
                            var that = $(this);
                            var smim = that.find('img');
                            var d = that.parents('.sm-edit').data('type')
                            if (smim.length > 1 && typeof that.attr('data-asp') != 'undefined') {
                                if (d > 1000) {
                                    if (that.hasClass('slick-initialized')) {
                                        that.slick('unslick')
                                    }
                                    if (smim.length > 1 && that.attr('data-asp') != '4' && that.attr('data-asp') != '6' && that.attr('data-asp') != '7') {
                                        console.log(d+' slick')
                                        that.slick({
                                            dots: false,
                                            infinite: true,
                                            slidesToShow: 1,
                                            adaptiveHeight: true,
                                            slidesToScroll: 1,
                                            prevArrow: "<div class='sm-sl-arrow sm-prev'></div>",
                                            nextArrow: "<div class='sm-sl-arrow sm-next'></div>",
                                        })
                                    }
                                }
                            } else {
                                that.hasClass('slick-initialized');
                                if (d > 1000) {
                                    if (that.hasClass('slick-initialized')) {
                                        that.slick('unslick')
                                    }
                                }
                            }
                        })
                    }, 1000)
                }

                $(window).on('resize',function(){
                    if($('.sm-own_wrapper-img img').length > 1) {
                        console.log('ownSlick from resize')
                        ownSlick();
                    }
                })

                if (typeof window.parent.demo_view != 'undefined') { // для демо
                    var demo_view = window.parent.demo_view;

                    if (demo_view) {
                        $('[data-sm-tel]').toggleClass('sm-demo_view', true);
                        $('[data-sm-contact-mes]').toggleClass('sm-demo_view', true);
                        $('[data-sm-anketa-send]').toggleClass('sm-hidden', true);
                    }
                }

                function checkVisibility(element, callback) {
                    const rect = element.getBoundingClientRect();
                    const isVisible = (
                        rect.top <= window.innerHeight/2 &&
                        rect.bottom >= 0
                    );
                    if (isVisible) callback();
                }

                function handleScroll() {
                    if ($('.sm-editor_preview').length > 0) { // для редактора
                        document.querySelectorAll('.sm-edit').forEach(el => {
                            checkVisibility(el, () => {
                                var data = {cursect: $(el).attr('data-type')}
                                var event = new CustomEvent('scrollPos', {detail: data})
                                window.parent.document.dispatchEvent(event)
                            });
                        });
                    }

                    $('.sm-mob-btn').toggleClass('sm-hidden_slow',$(window).scrollTop() < $(window).innerHeight() / 2)

                    // Проигрываем анимации
                    if (typeof handleAnimationTemplateElements === 'function') handleAnimationTemplateElements();
                    // ------------------------------------------------

                }

                let isThrottled = false;
                window.addEventListener('scroll',  () => {if (!isThrottled) {
                    handleScroll();
                    isThrottled = true;
                    setTimeout(() => { isThrottled = false; }, 100);
                }})
                window.addEventListener('load',  () => {if (!isThrottled) {
                    handleScroll();
                    isThrottled = true;
                    setTimeout(() => { isThrottled = false; }, 100);
                }})
                window.addEventListener('resize', () => { if (!isThrottled) {
                    handleScroll();
                    isThrottled = true;
                    setTimeout(() => { isThrottled = false; }, 100);
                }})
            }
        