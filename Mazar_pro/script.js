/* =========================================
   Mazar — Interactive behaviors
   ========================================= */

//   AOS animations
AOS.init({ duration: 800, once: true, offset: 80 });

// Sticky navbar shadow on scroll
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  if (window.scrollY > 400) scrollTopBtn.classList.add('visible');
  else scrollTopBtn.classList.remove('visible');
});

// Scroll to top
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Contact form handler (demo)
const form = document.getElementById('contactForm');
const success = document.getElementById('formSuccess');
form.addEventListener('submit', e => {
  e.preventDefault();
  success.classList.add('show');
  form.reset();
  setTimeout(() => success.classList.remove('show'), 4000);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

const productsData = [
  {
    title: "فازة فرعونية",
    description: "زخارف هيروغليفية يدوية",
    price: "١٢٥٠ ج.م",
    image: "assets/vase.jpg",
    alt: "فازة فرعونية مزخرفة"
  },
  {
    title: "طاقية مُطرّزة",
    description: "تتريز يدوي بألوان زاهية",
    price: "٣٥٠ ج.م",
    image: "assets/taqiyah.jpg",
    alt: "طاقية مطرزة زاهية"
  },
  {
    title: "عقد نحاسي تراثي",
    description: "تصميم بدوي أصيل",
    price: "٧٨٠ ج.م",
    image: "assets/accessories.jpg",
    alt: "عقد نحاسي بدوي"
  },
  {
    title: "صندوق أرابيسك",
    description: "خشب مُطعّم بالصدف",
    price: "٩٥٠ ج.م",
    image: "assets/box.jpg",
    alt: "صندوق خشب أرابيسك مطعم"
  },
  {
    title: "فانوس نحاسي",
    description: "نقوش يدوية مفرغة",
    price: "٦٢٠ ج.م",
    image: "assets/lantern.jpg",
    alt: "فانوس نحاسي منقوش"
  },
  {
    title: "طاقية نوبية أصيلة",
    description: "ألوان التراث النوبي الدافئة",
    price: "٤٢٠ ج.م",
    image: "assets/taqiyah_2.jpg",
    alt: "طاقية نوبية مُطرّزة"
  },
  {
    title: "دلاية اسم مخصصة",
    description: "نحاس مطلي ذهب، تصميمك الخاص",
    price: "١٠٥٠ ج.م",
    image: "assets/custom_pendant.jpg",
    alt: "دلاية نحاسية مخصصة"
  },
  {
    title: "صندوق الكنز الملكي",
    description: "أرابيسك، صدف، ومفصلات نحاسية",
    price: "٢٨٠٠ ج.م",
    image: "assets/treasure_box.jpg",
    alt: "صندوق كنز تراثي كبير"
  },
  {
    title: "مجموعة التراث",
    description: "تشكيلة مختارة بعناية",
    price: "من ٢٥٠ ج.م",
    image: "assets/hero.jpg",
    alt: "مجموعة تحف مصرية متنوعة"
  },
  {
    title: "طبق نحاسي فني",
    description: "حفر يدوي دقيق، نقش عربي",
    price: "١٦٠٠ ج.م",
    image: "assets/copper_plate.jpg",
    alt: "طبق نحاسي مزخرف يدوياً"
  },
    {
    title: "جوبلان تراثي فرعوني",
    description: " سجاده حائط غزل يدوي بنقوش ملكية",
    price: "١٩٥٠ ج.م",
    image: "assets/tapestry.jpg",
    alt: "جوبلان تراثي فرعوني"
  },
  {
    title: "مجموعة البخور الملكية",
    description: "عود أصيل ومبخرة نحاسية صغيرة",
    price: "٨٩٠ ج.م",
    image: "assets/incense_set.jpg",
    alt: "مجموعة بخور وعود ملكية"
  }
];

 const container = document.getElementById("productsContainer");

 productsData.forEach((product, index) => {
   const aosDelay = index * 100;
  const productCard = `
    <article class="product-card" data-aos="fade-up" data-aos-delay="${aosDelay}">
      <div class="product-img">
        <img src="${product.image}" alt="${product.alt}" loading="lazy" />
      </div>
      <div class="product-info">
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <span class="price">${product.price}</span>
      </div>
    </article>
  `;
  container.innerHTML += productCard;
});
