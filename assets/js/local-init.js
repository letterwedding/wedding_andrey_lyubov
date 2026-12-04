// A browser save includes Slick's generated HTML but cannot retain its JS state.
// Restore the original wish content before starting the original site scripts.
for (let index = 0; index < 3; index++) {
    const key = 'WISH_TEXT_ITEMS_' + index;
    const element = document.querySelector('[data-sm-text="' + key + '"]');
    if (element) {
        window.data_value[key] = element.innerHTML;
        const alignment = Array.from(element.classList).find(name => name.startsWith('sm-text_align-'));
        if (alignment) window.data_value[key + '_ALIGN'] = alignment.replace('sm-text_align-', '');
    }
}
$('.sm-wishes__content-slider').empty().removeClass('slick-initialized slick-slider slick-dotted');
$('#mobmenu ul').empty();
$('body').removeClass('curtains-opened curtains');
$('.sm-opener').removeClass('active');
$(function () {
    initAll();
});
