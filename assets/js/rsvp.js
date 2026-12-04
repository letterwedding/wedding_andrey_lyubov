(() => {
    'use strict';
    const form = document.getElementById('guest-form');
    const status = document.getElementById('form-status');
    const submit = document.getElementById('rsvp-submit');
    const drinks = document.getElementById('drinks-fieldset');
    const nameInput = form.elements.name;
    let pending = null;
    let requestId = '';
    let fingerprint = '';

    function updateAttendance() {
        const declined = form.elements.attendance.value === 'К сожалению, не смогу';
        drinks.hidden = declined;
        drinks.disabled = declined;
    }
    form.addEventListener('change', event => {
        updateAttendance();
        const input = event.target;
        if (input.name !== 'drinks' || !input.checked) return;
        const none = input.value === 'Не пью алкоголь';
        for (const other of drinks.querySelectorAll('input')) {
            if (other !== input && (none || other.value === 'Не пью алкоголь')) other.checked = false;
        }
    });
    nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));

    function finish(ok, message) {
        if (!pending) return;
        clearTimeout(pending.timer);
        clearTimeout(pending.pollTimer);
        clearTimeout(pending.noticeTimer);
        clearTimeout(pending.scriptTimer);
        if (pending.script) pending.script.remove();
        delete window[pending.callback];
        pending = null;
        submit.disabled = false;
        submit.textContent = 'Отправить ответ';
        form.removeAttribute('aria-busy');
        form.querySelectorAll('input').forEach(input => { input.disabled = false; });
        updateAttendance();
        status.textContent = message;
        status.classList.toggle('is-error', !ok);
        if (ok) {
            form.hidden = true;
            const success = document.getElementById('rsvp-success');
            success.hidden = false;
            success.focus();
        }
    }

    function checkSaved(endpoint) {
        if (!pending) return;
        clearTimeout(pending.scriptTimer);
        if (pending.script) pending.script.remove();
        const url = new URL(endpoint);
        url.searchParams.set('action', 'status');
        url.searchParams.set('requestId', pending.requestId);
        url.searchParams.set('callback', pending.callback);
        url.searchParams.set('_', Date.now());
        const script = document.createElement('script');
        script.src = url.href;
        script.onerror = () => {
            if (pending && pending.script === script) scheduleCheck(endpoint, 2500);
        };
        pending.script = script;
        // A stalled acknowledgement must not stop all further checks.
        pending.scriptTimer = setTimeout(() => {
            if (pending && pending.script === script) scheduleCheck(endpoint, 0);
        }, 12000);
        document.head.appendChild(script);
    }

    function scheduleCheck(endpoint, delay) {
        if (!pending) return;
        clearTimeout(pending.pollTimer);
        clearTimeout(pending.scriptTimer);
        pending.pollTimer = setTimeout(() => checkSaved(endpoint), delay);
    }

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (pending || !form.reportValidity()) return;
        const name = nameInput.value.trim().replace(/\s+/g, ' ');
        if (!name) {
            nameInput.setCustomValidity('Пожалуйста, введите имя и фамилию.');
            nameInput.reportValidity();
            return;
        }
        const data = new FormData(form);
        const selectedDrinks = data.getAll('drinks');
        data.delete('drinks');
        data.set('name', name);
        data.set('drinks', JSON.stringify(selectedDrinks));
        let endpoint;
        try {
            endpoint = new URL(window.RSVP_CONFIG.endpoint);
            if (endpoint.origin !== 'https://script.google.com' || !/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname)) throw new Error('Invalid endpoint');
        } catch {
            status.textContent = 'Отправка временно недоступна. Пожалуйста, свяжитесь с нами или ведущим по номеру ' + window.RSVP_CONFIG.contactPhone + '.';
            status.classList.add('is-error');
            return;
        }
        const nextFingerprint = JSON.stringify(Array.from(data.entries()));
        if (!requestId || fingerprint !== nextFingerprint) {
            requestId = window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
            fingerprint = nextFingerprint;
        }
        data.set('requestId', requestId);
        status.textContent = 'Отправляем ваш ответ…';
        status.classList.remove('is-error');
        submit.disabled = true;
        submit.textContent = 'Отправляем…';
        form.setAttribute('aria-busy', 'true');
        form.querySelectorAll('input').forEach(input => { input.disabled = true; });
        const callback = 'weddingRsvpAck_' + requestId.replace(/-/g, '_');
        pending = {requestId, callback, script: null, pollTimer: null, scriptTimer: null,
            noticeTimer: setTimeout(() => {
                if (pending) status.textContent = 'Сохранение занимает чуть больше времени. Пожалуйста, подождите…';
            }, 10000),
            timer: setTimeout(() => finish(false, 'Не удалось подтвердить сохранение ответа. Попробуйте отправить ещё раз или свяжитесь с нами по телефону.'), 90000)};
        window[callback] = result => {
            if (!pending || !result || result.type !== 'andrey-lyubov-rsvp' || result.requestId !== pending.requestId) return;
            if (result.saved === true) finish(true, 'Спасибо! Ваш ответ сохранён.');
            else scheduleCheck(endpoint.href, 2000);
        };
        // The opaque POST response cannot prove delivery; confirm the exact request in Sheets.
        // Start checking independently: a slow POST redirect can outlive the actual write.
        scheduleCheck(endpoint.href, 1000);
        fetch(endpoint.href, {method: 'POST', mode: 'no-cors', credentials: 'omit', body: new URLSearchParams(data)})
            .catch(() => {});
    });
    updateAttendance();
})();
