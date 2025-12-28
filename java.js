/*DODAVANJE NAV I FOOTERA */
document.addEventListener("DOMContentLoaded", () => {
    const includes = [
        { id: "navbar", file: "styles/navbar.html" },
        { id: "footer", file: "styles/footer.html" }
    ];

    includes.forEach(({ id, file }) => {
        const el = document.getElementById(id);
        if (el) {
            fetch(file)
                .then(response => {
                    if (!response.ok) throw new Error(`Cannot load ${file}`);
                    return response.text();
                })
                .then(html => {
                    el.innerHTML = html;
                })
                .catch(err => {
                    console.error(err);
                    el.innerHTML = `<p style="color:red;">Error loading ${file}</p>`;
                });
        }
    });
});

const counters = document.querySelectorAll('.broj');
let started = false;


function startCounter(entries) {
if (entries[0].isIntersecting && !started) {
started = true;
counters.forEach(counter => {
const target = +counter.getAttribute('data-target');
let value = 0;
const increment = target / 50; //brzina


const update = () => {
value += increment;
if (value < target) {
counter.textContent = Math.floor(value);
requestAnimationFrame(update);
} else {
counter.textContent = target;
}
counter.style.opacity = 1;
counter.style.transform = 'translateY(0)';
};


update();
});
}
}


const observer = new IntersectionObserver(startCounter, {
threshold: 0.3
});



const _brojkeGrid = document.querySelector('.brojke-grid');
if (_brojkeGrid) {
    observer.observe(_brojkeGrid);
} else {

}



document.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
    document.body.appendChild(btn);
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    const toggle = () => {
        if (window.scrollY > 300) btn.classList.add('show');
        else btn.classList.remove('show');
    };

    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
});

//odeljenja
$(document).ready(function () {
  const Scrollbar = window.Scrollbar;

  Scrollbar.use(window.OverscrollPlugin);

  const customScroll = Scrollbar.init(
    document.querySelector('.js-scroll-list'),
    {
      plugins: {
        overscroll: true
      }
    }
  );

  const $items = $('.js-scroll-list-item');

  $items.eq(0).addClass('item-focus');
  $items.eq(1).addClass('item-next');

  customScroll.addListener(({ offset }) => {
  const scrollTop = offset.y;
  const containerHeight = $('.js-scroll-list').height();
  const center = scrollTop + containerHeight *0.35;

  const $items = $('.js-scroll-list-item');

  /* 🔹 KADA SI NA VRHU */
  if (scrollTop <= 5) {
    $items.removeClass('item-hide item-focus item-next');
    $items.eq(0).addClass('item-focus');
    $items.eq(1).addClass('item-next');
    return;
  }

  $items.each(function (index) {
    const $item = $(this);
    const itemTop = $item.position().top + scrollTop;
    const itemBottom = itemTop + $item.outerHeight();

    if (center >= itemTop && center <= itemBottom) {
      $items.removeClass('item-focus item-next item-hide');

      $item.addClass('item-focus');
      $item.next().addClass('item-next');

      if (index > 0) {
        $items.slice(0, index).addClass('item-hide');
      }

      return false;
    }
  });
});

});
