// Settings captured with the original invitation. All presentation assets are local.
window.localInvitation = true;
window.demo_view = false;
window.d_groom = 'Андрей';
window.d_bride = 'Любовь';
window.d_mdate = '12.03.2027';
window.d_bdate = '25.01.2027';
window.dweeks_short = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
window.offsections = [];
window.allsections = [];
window.data_value = {};
window.scrollToBlock = function (section) {
    const block = document.querySelector('.sm-edit[data-type="' + section + '"]');
    if (block) block.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
