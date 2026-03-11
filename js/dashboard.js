// ===== Dashboard Sidebar Toggle =====
document.addEventListener('DOMContentLoaded', function () {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const dashboardMain = document.querySelector('.dashboard-main');

    if (sidebarToggle && sidebar && dashboardMain) {
        // Create overlay for mobile
        var overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);

        var isMobile = window.innerWidth <= 992;

        sidebarToggle.addEventListener('click', function () {
            if (isMobile) {
                sidebar.classList.toggle('sidebar--open');
                overlay.classList.toggle('sidebar-overlay--visible');
            } else {
                sidebar.classList.toggle('sidebar--collapsed');
                dashboardMain.classList.toggle('dashboard-main--expanded');
            }
        });

        overlay.addEventListener('click', function () {
            sidebar.classList.remove('sidebar--open');
            overlay.classList.remove('sidebar-overlay--visible');
        });

        // Recalculate on resize
        window.addEventListener('resize', function () {
            isMobile = window.innerWidth <= 992;
            if (!isMobile) {
                sidebar.classList.remove('sidebar--open');
                overlay.classList.remove('sidebar-overlay--visible');
            }
        });
    }

    // ===== Search filter for tables =====
    var searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            var query = this.value.toLowerCase();
            var rows = document.querySelectorAll('.data-table tbody tr');
            rows.forEach(function (row) {
                var text = row.textContent.toLowerCase();
                row.style.display = text.includes(query) ? '' : 'none';
            });
        });
    }
});
