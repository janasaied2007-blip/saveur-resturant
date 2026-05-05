window.addEventListener('scroll', function () {
    const nav = document.querySelector('nav');
    const hero = document.querySelector('.home-img');
    if (!nav || !hero) {
        return;
    }
    const heroHeight = hero.offsetHeight;

    if (window.scrollY > heroHeight * 0.85) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

function toggleDarkMode() {
    const body = document.body;
    const btn = document.getElementById('darkModeBtn');
    if (!btn) {
        return;
    }
    
    body.classList.toggle('dark-mode');
    
        if (body.classList.contains('dark-mode')) {
        btn.textContent = 'Light Theme';
        localStorage.setItem('theme', 'dark');
    } else {
        btn.textContent = 'Dark Theme';
        localStorage.setItem('theme', 'light');
    }
}




function toggleLayout() {
    const body = document.body;
    const btn = document.getElementById('layoutBtn');
    if (!btn) {
        return;
    }
    

    body.classList.toggle('modern-layout');
     
        if (body.classList.contains('modern-layout')) {
        btn.textContent = 'Classic Layout';
        localStorage.setItem('layout', 'modern');
    } else {
        btn.textContent = 'Change Layout';
        localStorage.setItem('layout', 'classic');
    }
}

// تذكر اختيار المستخدم
function setSharedLinks() {
    const pageMap = {
        home: 'home/index.html',
        menu1: 'menu1/web pro/menu2.html',
        menu2: 'menu2/Resturant.menu1/index.html',
        menu3: 'menu3/final_project/index2.html',
        page2: 'page2/project/HTMLPage1.html',
        page3: 'page3/IT team project/chef page.html',
        form1: 'form1/form1/project/index.html',
        form2: 'form 2/feedback.project/index.html'
    };

    const currentHref = decodeURIComponent(window.location.href).replace(/\\/g, '/');
    const projectMarker = '/project/';
    const projectIndex = currentHref.toLowerCase().indexOf(projectMarker);
    if (projectIndex === -1) {
        return;
    }
    const projectRoot = currentHref.slice(0, projectIndex + projectMarker.length);

    document.querySelectorAll('[data-page]').forEach((link) => {
        const key = link.getAttribute('data-page');
        if (!key || !pageMap[key]) {
            return;
        }
        link.href = encodeURI(`${projectRoot}${pageMap[key]}`);
    });
}

window.addEventListener('DOMContentLoaded', () => {
    setSharedLinks();
    const savedTheme = localStorage.getItem('theme');
    const darkBtn = document.getElementById('darkModeBtn');
    if (savedTheme === 'dark' && darkBtn) {
        document.body.classList.add('dark-mode');
        darkBtn.textContent = 'Light Theme';
    }

    // Layout
    const savedLayout = localStorage.getItem('layout');
    const layoutBtn = document.getElementById('layoutBtn');
    if (savedLayout === 'modern' && layoutBtn) {
        document.body.classList.add('modern-layout');
        layoutBtn.textContent = 'Classic Layout';
    }
});





