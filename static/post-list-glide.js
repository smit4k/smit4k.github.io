const hoverAvailable = window.matchMedia('(hover: hover)');

for (const scope of document.querySelectorAll('#home-writing, .all-post-list')) {
    const glide = document.createElement(scope.matches('ul') ? 'li' : 'div');
    glide.className = 'post-list-glide';
    glide.setAttribute('role', 'presentation');
    glide.setAttribute('aria-hidden', 'true');
    scope.prepend(glide);

    let activeRow = null;
    let focusoutFrame = 0;

    function activate(row) {
        activeRow = row;
        const scopeRect = scope.getBoundingClientRect();
        const rowRect = row.getBoundingClientRect();
        glide.style.left = `${rowRect.left - scopeRect.left - scope.clientLeft + scope.scrollLeft}px`;
        glide.style.width = `${rowRect.width}px`;
        glide.style.translate = `0 ${rowRect.top - scopeRect.top - scope.clientTop + scope.scrollTop}px`;
        glide.style.height = `${rowRect.height}px`;
        glide.classList.add('on');
    }

    function deactivate() {
        activeRow = null;
        glide.classList.remove('on');
    }

    function rowFor(target) {
        if (!(target instanceof Element)) return null;
        const row = target.closest('.post-list > li');
        return row && scope.contains(row) ? row : null;
    }

    scope.addEventListener('pointerover', (event) => {
        if (!hoverAvailable.matches) return;
        const row = rowFor(event.target);
        if (row && row !== activeRow) activate(row);
        else if (!row && !scope.querySelector(':focus-visible')) deactivate();
    });

    scope.addEventListener('pointerleave', () => {
        const focusedRow = scope.querySelector(':focus-visible')?.closest('.post-list > li');
        if (focusedRow) activate(focusedRow);
        else deactivate();
    });

    scope.addEventListener('focusin', (event) => {
        const target = event.target;
        if (!(target instanceof Element) || !target.matches(':focus-visible')) return;
        cancelAnimationFrame(focusoutFrame);
        const row = rowFor(target);
        if (row) activate(row);
    });

    scope.addEventListener('focusout', () => {
        cancelAnimationFrame(focusoutFrame);
        focusoutFrame = requestAnimationFrame(() => {
            if (!scope.matches(':hover') && !scope.querySelector(':focus-visible')) deactivate();
        });
    });

    window.addEventListener('resize', () => {
        if (activeRow?.isConnected) activate(activeRow);
    });

    new ResizeObserver(() => {
        if (activeRow?.isConnected) activate(activeRow);
    }).observe(scope);
}
