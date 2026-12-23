/* ==========================================================
   KINGFOOD | RESTAURANT, PERSIAN FOOD & BAKERY | KINGFOOD.CA
========================================================== */

function switchTab(tabName) {
            const url = new URL(window.location.href);
            url.searchParams.set('tab', tabName);
            window.location.href = url.toString();
        }

        function submitUrlAction(action, path) {
            const form = document.getElementById('urlForm');
            const pathInput = document.getElementById('selectedPath');
            const actionInput = document.getElementById('selectedAction');
            const reasonValueInput = document.getElementById('selectedReason');
            let reasonInput = null;

            document.querySelectorAll('.reason-input').forEach(input => {
                if (input.dataset.path === path) {
                    reasonInput = input;
                }
            });

            pathInput.value = path;
            actionInput.value = action;
            reasonValueInput.value = reasonInput ? reasonInput.value.trim() : '';

            if (action === 'block' && !reasonValueInput.value) {
                reasonInput.focus();
                return;
            }

            form.submit();
        }

        function scrollToCategory(anchorId) {
            const target = document.getElementById(anchorId);
            if (!target) {
                return;
            }

            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.value = '';
            }
            filterUrls();

            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function filterUrls() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const rows = document.querySelectorAll('.url-row');
            const categoryRows = document.querySelectorAll('.category-row');
            const categoryButtons = document.querySelectorAll('.category-pill');
            const emptyState = document.getElementById('searchEmptyState');
            let visibleRowsCount = 0;

            rows.forEach(row => {
                const rowText = [
                    row.getAttribute('data-path') || '',
                    row.getAttribute('data-category') || '',
                    row.getAttribute('data-status') || '',
                    row.getAttribute('data-reason') || '',
                    row.textContent || '',
                ].join(' ').toLowerCase();

                if (rowText.includes(searchTerm)) {
                    row.style.display = '';
                    visibleRowsCount += 1;
                } else {
                    row.style.display = 'none';
                }
            });

            categoryRows.forEach(categoryRow => {
                let nextRow = categoryRow.nextElementSibling;
                let hasVisibleChild = false;

                while (nextRow && !nextRow.classList.contains('category-row')) {
                    if (nextRow.classList.contains('url-row') && nextRow.style.display !== 'none') {
                        hasVisibleChild = true;
                        break;
                    }
                    nextRow = nextRow.nextElementSibling;
                }

                categoryRow.style.display = hasVisibleChild ? '' : 'none';
            });

            categoryButtons.forEach(button => {
                const anchorId = button.getAttribute('data-category-anchor');
                const targetRow = anchorId ? document.getElementById(anchorId) : null;
                if (targetRow && targetRow.style.display === 'none') {
                    button.classList.add('hidden-by-search');
                } else {
                    button.classList.remove('hidden-by-search');
                }
            });

            if (emptyState) {
                emptyState.style.display = visibleRowsCount === 0 ? 'block' : 'none';
            }
        }

        setTimeout(() => {
            const alerts = document.querySelectorAll('.alert');
            alerts.forEach(alert => {
                setTimeout(() => {
                    alert.style.display = 'none';
                }, 3000);
            });
        }, 100);
