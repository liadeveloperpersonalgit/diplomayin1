let cart = JSON.parse(localStorage.getItem('cart')) || []; 
let currentLang = localStorage.getItem('lang') || 'am'; // 'hy'-ի փոխարեն միշտ 'am'/ Վերցնում ենք հիշողությունից կամ ստեղծում դատարկը
let lastSearchResults = [];
let lastCategory = null;

const categories = [
    { am: "Կենսաակտիվ հավելումներ", en: "Supplements", ru: "Бады" },
    { am: "Կոսմետիկա", en: "Cosmetics", ru: "Косметика" },
    { am: "Դեղորայք", en: "Medicine", ru: "Лекарства" },
    { am: "Մայր և երեխա", en: "Mother & Baby", ru: "Мать и дитя" },
    { am: "Բժշկական սարքավորումներ", en: "Medical Devices", ru: "Медтехника" },
    { am: "Հիգիենայի պարագաներ", en: "Hygiene", ru: "Гигиена" },
    { am: "Սնունդ", en: "Food", ru: "Питание" },
];

const translations = {
    am: {
        location: "Երևան, Հայաստան",
        categoriesBtn: "Բոլոր կատեգորիաները",
        searchPlaceholder: "Որոնում․․․",
        compare: "Համեմատել",
        cart: "Զամբյուղ",
        profile: "Մուտք",
        viewAll: "Դիտել բոլորը",
        found: "Գտնվել է",
        items: "ապրանք",
        add: "Ավելացնել",
        back: "Հետ",
        empty: "Այս բաժնում դեռ ապրանքներ չկան:",
        sidebarTitle: "Կատեգորիաներ",
        // Սլայդերի տեքստերը
        banner1Title: "Պատվիրիր տնից, <br>ստացիր QR-ով",
        banner1Btn: "ԻՄԱՆԱԼ ԱՎԵԼԻՆ",
        banner2Title: "Վիտամին C <br><span class='text-warning'>-40% Զեղչ</span>",
        banner2Btn: "ԳՆԵԼ ՀԻՄԱ",
        viewAll: "Տեսնել բոլորը", 
        cosmetics: "Կոսմետիկա",
        motherAndChild: "Մայր և երեխա",
        add: "Ավելացնել",
        'cart-title-text': "Իմ զամբյուղը",
        addedToCart: "հաջողությամբ ավելացվեց զամբյուղ",
        clearCart: "Մաքրել",
        total: "Ընդհանուր՝",
        checkout: "ՁԵՎԱԿԵՐՊԵԼ ՊԱՏՎԵՐԸ",
        emptyCart: "Զամբյուղը դատարկ է",
        comparePlaceholder: "Դեղի անունը...",
        bestPrice: "Գտնել լավագույն գինը",
        enterDrugName: "Մուտքագրեք դեղի անունը համեմատելու համար",
        pharmacyMap: "Դեղատների քարտեզ",
        selectPharmacy: "Ընտրեք դեղատունը՝ տեղադիրքը տեսնելու համար",
        // Footer (օրինակ)
        "footer-subscribe-title": "Բաժանորդագրվեք մեր նորություններին",
       "footer-subscribe-desc": "Բաժանորդագրվեք և առաջինը տեղեկացեք մեր նոր ծառայությունների և հատուկ առաջարկների մասին:",
        emailPlaceholder: "Էլ. հասցե",
        followUs: "Հետևեք մեզ՝",
        "footer-col1-title": "Օգնություն",
        howToBuy: "Ինչպես գնել օնլայն",
        faq: "Հաճախ տրվող հարցեր",
        pharmacies: "Դեղատներ",
        payment: "Վճարման եղանակ",
        col2: "Ծառայություններ",
        offer: "Հանրային առաջարկ",
        privacy: "Գաղտնիության քաղաքականություն",
        wholesale: "Մեծածախ առաջարկներ",
        blog: "Բլոգ",
        col3: "Ընկերության մասին",
        "link-about" : "Մեր մասին",
        jobs: "Աշխատանք",
        license: "Լիցենզիա",
        contact: "Հետադարձ կապ",
        col4: "Կոնտակտներ",
        address: "ք. Երևան, Ամիրյան 4/6",
        pharmacyMap: "Դեղատների քարտեզ",
        selectPharmacy: "Ընտրեք դեղատունը՝ տեղադիրքը տեսնելու համար",
        mapPlaceholder: "Քարտեզը կհայտնվի այստեղ",
        bestOptions: "Լավագույն տարբերակներ",
        otherOptions: "Այլ տարբերակներ",
        addresses: "Հասցեներ",
        viewAll: "Տեսնել բոլորը",
        checkout_title: "Պատվերի ձևակերպում",
        delivery_method: "Ստացման եղանակ",
        pickup: "Դեղատնից",
        delivery: "Առաքում",
        confirm_btn: "ՀԱՍՏԱՏԵԼ ՊԱՏՎԵՐԸ",
        cancel_btn: "Չեղարկել պատվերը",
        checkout_title: "Պատվերի ձևակերպում",
        delivery_method: "Ստացման եղանակ",
        pickup_option: "Դեղատնից",
        delivery_option: "Առաքում",
        self_pickup: "Ինքնուրույն ստացում",
        hub_pickup: "Մեկ կետից ստացում",
        hub_desc: "+500 ֏ • Հավաքագրում մեր մասնաճյուղում",
        receiver_info: "Ստացողի տվյալները",
        placeholder_name: "Անուն Ազգանուն*",
        placeholder_phone: "+374 __ ___ ___*",
        pickup_location: "Ստացման վայրը",
        main_branch_name: "Spot Pharmacy (Գլխավոր մասնաճյուղ)",
        main_branch_address: "ք. Երևան, Ամիրյան 4/6",
        work_hours: "Աշխատանքային ժամեր: 09:00 - 22:00",
        delivery_address_title: "Առաքման հասցե",
        placeholder_street: "Փողոց, տուն/շենք*",
        placeholder_apt: "Բնակարան",
        placeholder_floor: "Հարկ",
        date_time_title: "Ստացման օրը և ժամը",
        confirm_btn: "ՀԱՍՏԱՏԵԼ ՊԱՏՎԵՐԸ",
        cancel_btn: "Չեղարկել պատվերը",
        your_cart: "Ձեր զամբյուղը",
        login_title: "Մուտք",
        login_subtitle: "Մուտք գործեք ձեր հաշիվ",
        p_email: "Էլ. հասցե",
        p_pass: "Գաղտնաբառ",
        login_btn: "ՄՈՒՏՔ ԳՈՐԾԵԼ",
        no_account: "Չունե՞ք հաշիվ:",
        register_link: "Գրանցվել",
        p_name: "Անուն Ազգանուն",
        p_name_placeholder: "Անուն Ազգանուն...",
        register_btn: "ԳՐԱՆՑՎԵԼ",
        service_fee: "Ծառայության վճար՝",
        total_label: "Ընդամենը՝",
        back_btn: "Հետ",
        add_to_cart: "Ավելացնել զամբյուղ",
        buy_now: "Գնել հիմա",
        delivery_info: "Արագ առաքում և երաշխավորված որակ:"
    },
    en: {
        location: "Yerevan, Armenia",
        categoriesBtn: "All Categories",
        searchPlaceholder: "Search․․․",
        cart: "Cart",
        profile: "Login",
        compare: "Compare",
        viewAll: "See more",
        found: "Found",
        items: "products",
        add: "Add to cart",
        back: "Back",
        empty: "No products in this category yet.",
        add: "Add to cart",
        'cart-title-text' : "My Cart",
        addedToCart: "successfully added to cart",
        clearCart: "Clear",
        total: "Total:",
        comparePlaceholder: "Drug name...",
        bestPrice: "Find the best price",
        enterDrugName: "Enter the drug name to compare",
        pharmacyMap: "Pharmacy Map",
        selectPharmacy: "Select a pharmacy to see the location",
        checkout: "CHECKOUT",
        emptyCart: "Your cart is empty",
        sidebarTitle: "Categories",
        banner1Title: "Order from home, <br>get with QR",
        banner1Btn: "LEARN MORE",
        banner2Title: "Vitamin C <br><span class='text-warning'>-40% Discount</span>",
        banner2Btn: "BUY NOW",
        "footer-subscribe-title": "Subscribe to our newsletter",
        viewAll: "View all",
        cosmetics: "Cosmetics",
        motherAndChild: "Mother and Child",
        "footer-subscribe-desc" : "Subscribe and be the first to know about our new services and special offers.",
        emailPlaceholder: "Email address",
        followUs: "Follow us:",
        "footer-col1-title" : "Help",
        howToBuy: "How to buy online",
        faq: "FAQ",
        pharmacies: "Pharmacies",
        payment: "Payment methods",
        col2: "Services",
        offer: "Public offer",
        privacy: "Privacy policy",
        wholesale: "Wholesale offers",
        blog: "Blog",
        col3 : "About Company",
        about: "About us",
        jobs: "Careers",
        license: "License",
        contact: "Feedback",
        col4: "Contacts",
        address: "4/6 Amiryan St, Yerevan",
        pharmacyMap: "Pharmacy Map",
        selectPharmacy: "Select a pharmacy to see the location",
        mapPlaceholder: "Map will appear here",
        bestOptions: "Best Options",
        otherOptions: "Other Options",
        addresses: "Addresses",
        viewAll: "View All",
        checkout_title: "Checkout",
        delivery_method: "Delivery Method",
        pickup: "Pickup",
        delivery: "Delivery",
        confirm_btn: "CONFIRM ORDER",
        cancel_btn: "Cancel Order",
        checkout_title: "Order Checkout",
        delivery_method: "Delivery Method",
        pickup_option: "Pickup from Pharmacy",
        delivery_option: "Delivery",
        self_pickup: "Self Pickup",
        hub_pickup: "Pickup from Hub",
        hub_desc: "+500 ֏ • Pickup from our main branch",
        receiver_info: "Receiver Details",
        placeholder_name: "Full Name*",
        placeholder_phone: "+374 __ ___ ___*",
        pickup_location: "Pickup Location",
        main_branch_name: "Spot Pharmacy (Main Branch)",
        main_branch_address: "4/6 Amiryan St, Yerevan",
        work_hours: "Working hours: 09:00 - 22:00",
        delivery_address_title: "Delivery Address",
        placeholder_street: "Street, house/building*",
        placeholder_apt: "Apartment",
        placeholder_floor: "Floor",
        date_time_title: "Pickup Date and Time",
        confirm_btn: "CONFIRM ORDER",
        login_title: "Login",
        login_subtitle: "Login to your account",
        p_email: "Email Address",
        p_pass: "Password",
        login_btn: "LOG IN",
        no_account: "Don't have an account?",
        register_link: "Register",
        p_name: "Full Name",
        p_name_placeholder: "Enter Full Name...",
        register_btn: "REGISTER",
        cancel_btn: "Cancel Order",
        your_cart: "Your Cart",
        service_fee: "Service Fee:",
        total_label: "Total:",
        back_btn: "Back",
        add_to_cart: "Add to Cart",
        buy_now: "Buy Now",
        delivery_info: "Fast delivery and guaranteed quality."
    },
    ru: {
        location: "Ереван, Армения",
        categoriesBtn: "Все категории",
        searchPlaceholder: "Поиск․․․",
        cart: "Корзина",
        profile: "Вход",
        compare: "Сравнить",
        viewAll: "Смотреть еще",
        found: "Найдено",
        items: "товаров",
        add: "Добавить",
        back: "Назад",
        add: "Добавить",
        'cart-title-text': "Моя корзина",
        comparePlaceholder: "Название лекарства...",
        bestPrice: "Найти лучшую цену",
        enterDrugName: "Введите название лекарства для сравнения",
        pharmacyMap: "Карта аптек",
        selectPharmacy: "Выберите аптеку, чтобы увидеть местоположение",
        addedToCart: "успешно добавлен в корзину",
        clearCart: "Очистить",
        total: "Итого:",
        checkout: "ОФОРМИТЬ ЗАКАЗ",
        emptyCart: "Корзина пуста",
        empty: "В этой категории пока нет товаров.",
        sidebarTitle: "Категории",
        banner1Title: "Заказывайте из дома, <br>получайте по QR",
        banner1Btn: "УЗНАТЬ БОЛЬШЕ",
        banner2Title: "Витамин C <br><span class='text-warning'>-40% Скидка</span>",
        banner2Btn: "КУПИТЬ СЕЙЧАС",
       "footer-subscribe-title": "Подпишитесь на наши новости",
        "footer-subscribe-desc" : "Подпишитесь и узнавайте первыми о наших новых услугах и спецпредложениях.",
        viewAll: "Посмотреть все",
        cosmetics: "Косметика",
        motherAndChild: "Мать и дитя",
        emailPlaceholder: "Эл. почта",
        followUs: "Следите за нами:",
        "footer-col1-title": "Помощь",
        howToBuy: "Как купить онлайн",
        faq: "Часто задаваемые вопросы",
        pharmacies: "Аптеки",
        payment: "Способы оплаты",
        col2: "Услуги",
        offer: "Публичная оферта",
        privacy: "Политика конфиденциальности",
        wholesale: "Оптовые предложения",
        blog: "Блог",
        col3 : "О компании",
        about: "О нас",
        jobs: "Работа",
        license: "Лицензия",
        contact: "Обратная связь",
        col4: "Контакты",
        address: "г. Ереван, ул. Амиряна 4/6",
        pharmacyMap: "Карта аптек",
        selectPharmacy: "Выберите аптеку, чтобы увидеть местоположение",
        mapPlaceholder: "Карта появится здесь",
        bestOptions: "Лучшие варианты",
        otherOptions: "Другие варианты",
        addresses: "Адреса",
        viewAll: "Показать все",
        checkout_title: "Оформление заказа",
        delivery_method: "Способ получения",
        pickup: "Из аптеки",
        delivery: "Доставка",
        confirm_btn: "ПОԴТВЕРДИТЬ ЗАКАЗ",
        cancel_btn: "Отменить заказ",
        checkout_title: "Оформление заказа",
        delivery_method: "Способ получения",
        pickup_option: "Из аптеки",
        delivery_option: "Доставка",
        self_pickup: "Самовывоз",
        hub_pickup: "Из одного пункта",
        hub_desc: "+500 ֏ • Сбор в нашем филиале",
        receiver_info: "Данные получателя",
        placeholder_name: "Имя Фамилия*",
        placeholder_phone: "+374 __ ___ ___*",
        pickup_location: "Место получения",
        main_branch_name: "Spot Pharmacy (Главный филиал)",
        main_branch_address: "г. Ереван, Амирян 4/6",
        work_hours: "Рабочие часы: 09:00 - 22:00",
        delivery_address_title: "Адрес доставки",
        placeholder_street: "Улица, дом/здание*",
        placeholder_apt: "Квартира",
        placeholder_floor: "Этаж",
        date_time_title: "Дата и время получения",
        confirm_btn: "ПОДТВЕРДИТЬ ЗАКАЗ",
        cancel_btn: "Отменить заказ",
        your_cart: "Ваша корзина",
        service_fee: "Сервисный сбор:",
        total_label: "Итого:",
        login_title: "Вход",
        login_subtitle: "Войдите в свой аккаунт",
        p_email: "Эл. почта",
        p_pass: "Пароль",
        login_btn: "ВОЙТИ",
        no_account: "Нет аккаунта?",
        register_link: "Регистрация",
        p_name: "Имя Фамилия",
        p_name_placeholder: "Имя Фамилия...",
        register_btn: "РЕГИСТРАЦИЯ",
       back_btn: "Назад",
        add_to_cart: "Добавить в корзину",
        buy_now: "Купить сейчас",
        delivery_info: "Быстрая доставка и гарантированное качество."
    },
}

const medicineDatabase = [
    // --- ԴԵՂՈՐԱՅՔ ---
   { id: 101, name: { am: "Ուտիկրան դպճ x 30", en: "Uticran", ru: "Утикран" }, price: 4432, oldPrice: 5540, category: "Դեղորայք", img: "images/4432.webp" },
    { id: 102, name: { am: "Պրոբուսի դաբ x 30", en: "Probuci", ru: "Пробуци" }, price: 4180, oldPrice: 5360, category: "Դեղորայք", img: "images/4180.webp" },
    { id: 103, name: { am: "Ցելեքս դաբ 200մգ x 10", en: "Celex 200mg", ru: "Целекс" }, price: 2600, oldPrice: 0, category: "Դեղորայք", img: "images/2600.webp"},
    { id: 104, name: { am: "Օմեգա 3 դաբ 1000մգ x 60", en: "Omega 3 1000mg", ru: "Омега 3" }, price: 8560, oldPrice: 0, category: "Դեղորայք", img: "images/8560.webp"},
    { id: 105, name: { am: "Տիամոքս դաբ 500մգ x 10", en: "Tiamox 500mg", ru: "Тиамокс" }, price: 1530, oldPrice: 0, category: "Դեղորայք", img: "images/1530.webp"},
    { id: 106, name: { am: "Զիտրոցին դիտ թ/պ 500մգ x 3", en: "Zitrocin 500mg", ru: "Зитроцин" }, price: 2500, oldPrice: 0, category: "Դեղորայք", img: "images/2500.webp"},
    { id: 107, name: { am: "Պարաբրուֆեն դիտ 600մգ x 10", en: "Parabrufen 600mg", ru: "Парабруфен" }, price: 2300, oldPrice: 0, category: "Դեղորայք", img: "images/2300.webp"},
    { id: 108, name: { am: "Կլոպիդոլ դիտ 75մգ x 20", en: "Clopidol 75mg", ru: "Клопидол" }, price: 3220, oldPrice: 0, category: "Դեղորայք", img: "images/3220.webp"},
    { id: 201, name: { am: "Ամոքսիկլավ - Դենկ փոշի 1000/125մգ x 8", en: "AmoxiClav Denk", ru: "Амоксиклав Денк" }, price: 4400, oldPrice: 0, category: "Դեղորայք", img: "images/4400.webp"},
    { id: 202, name: { am: "Ամոքսիկլավ - Դենկ դիտ թ/պ 500/62,5մգ x 16", en: "AmoxiClav Denk 500", ru: "Амоксиклав Денк 500" }, price: 3750, oldPrice: 0, category: "Դեղորայք", img: "images/3750.webp"},
    { id: 203, name: { am: "Գլիմեպիրիդ Դենկ դիտ 2մգ x 30", en: "Glimepiride Denk 2mg", ru: "Глимепирид Денк" }, price: 2490, oldPrice: 0, category: "Դեղորայք", img: "images/2490.webp"},
    { id: 204, name: { am: "Անաստրոզոլ-Դենկ դիտ թ/պ 1մգ x 30", en: "Anastrozole Denk", ru: "Анастрозол Денк" }, price: 10695, oldPrice: 11500, category: "Դեղորայք", img: "images/10695.webp"},
    { id: 205, name: { am: "Վիտ B - Դենկ դիտ թ/պ 100/200մգ x 100", en: "Vit B Denk 100", ru: "Вит Б Денк" }, price: 8450, oldPrice: 0, category: "Դեղորայք", img: "images/8450.webp"},
    { id: 206, name: { am: "Ամլո - Դենկ դիտ 10մգ x 50", en: "Amlo Denk 10mg", ru: "Амло Денк 10мг" }, price: 6351, oldPrice: 6830, category: "Դեղորայք", img: "images/6351.webp"},
    { id: 207, name: { am: "Ացիկլովիր Դենկ դիտ 200մգ x 25", en: "Acyclovir Denk 200", ru: "Ацикловир Денк" }, price: 4170, oldPrice: 0, category: "Դեղորայք", img: "images/4170.webp"},
    { id: 208, name: { am: "Վիլդա - Դենկ դիտ 50մգ x 28", en: "Vilda Denk 50mg", ru: "Вильда Денк" }, price: 5821, oldPrice: 6260, category: "Դեղորայք", img: "images/5821.webp"},
    { id: 209, name: { am: "Դեսլորա-Դենկ դիտ 5մգ x 10", en: "Deslora-Denk 5mg", ru: "Деслора-Денк" }, price: 1729, oldPrice: 1860, category: "Դեղորայք", img: "images/1729.webp"},
    { id: 210, name: { am: "Ամոքսիկլավ - Դենկ փոշի 1000/125մգ x 12", en: "AmoxiClav 12", ru: "Амоксиклав 12" }, price: 6600, oldPrice: 0, category: "Դեղորայք", img: "images/6600.webp"},

    // --- ԿԵՆՍԱԱԿՏԻՎ ՀԱՎԵԼՈՒՄՆԵՐ ---
    { id: 301, name: { am: "Ֆոլաթթու 400մկգ x 100", en: "Folic Acid 400mcg", ru: "Фолиевая кислота" }, price: 8891, oldPrice: 10220, category: "Կենսաակտիվ հավելումներ", img: "images/88912.webp" },
    { id: 302, name: { am: "Վիտամին B մասուրով x 100", en: "Vitamin B with Rose Hips", ru: "Витамин B" }, price: 14729, oldPrice: 16550, category: "Կենսաակտիվ հավելումներ", img: "images/14729.webp" },
    { id: 307, name: { am: "Ալֆա-Լիպոյաթթու Նեյչրս Բաունթի դեղ 100մգ x 60", en: "Alpha Lipoic Acid 100mg", ru: "Альфа-липоевая кислота 100мг" }, price: 11968, oldPrice: 13600, category: "Կենսաակտիվ հավելումներ", img: "images/11968.webp" },
    { id: 308, name: { am: "Ջենթլ Այրոն երկաթ Նեյչրս Բաունթի դեղ 28մգ x 90", en: "Gentle Iron 28mg", ru: "Джентл Айрон (железо) 28мг" }, price: 16794, oldPrice: 18870, category: "Կենսաակտիվ հավելումներ", img: "images/16794.webp" },
    { id: 309, name: { am: "Քրոմի պիկոլինատ Նեյչրս Բաունթի դեղ 200մկգ x 100", en: "Chromium Picolinate 200mcg", ru: "Пиколинат хрома 200мкг" }, price: 11631, oldPrice: 13370, category: "Կենսաակտիվ հավելումներ", img: "images/11631.webp" },
    { id: 310, name: { am: "Վիտամին Դ3 400 ԱՄ Նեյչրս Բաունթի դեղ x 100", en: "Vitamin D3 400 IU", ru: "Витамин D3 400 МЕ" }, price: 12958, oldPrice: 14560, category: "Կենսաակտիվ հավելումներ", img: "images/12958.webp" },
    { id: 313, name: { am: "Կալցիում-Մագնեզիում-Ցինկ վիտամին D3-ով դեղ x 100", en: "Calcium Magnesium Zinc with D3", ru: "Кальций-Магний-Цинк + D3" }, price: 12020, oldPrice: 13660, category: "Կենսաակտիվ հավելումներ", img: "images/12020.webp" },
    { id: 314, name: { am: "Գլյուկոզամին խոնդրոիտին Նեյչրս Բաունթի դեղ x 110", en: "Glucosamine Chondroitin Complex", ru: "Глюкозамин Хондроитин" }, price: 17924, oldPrice: 20140, category: "Կենսաակտիվ հավելումներ", img: "images/17924.webp" },
    { id: 315, name: { am: "Մազերի մաշկի և եղունգների ծամվող դեղ x 60", en: "Hair, Skin & Nails Gummies", ru: "Жевательные витамины для волос, кожи и ногтей" }, price: 20710, oldPrice: 23270, category: "Կենսաակտիվ հավելումներ", img: "images/20710.webp" },
    { id: 316, name: { am: "Հիալուրոնաթթու Նեյչրս Բաունթի դեղ 100մգ x 30", en: "Hyaluronic Acid 100mg", ru: "Гиалуроновая кислота 100мг" }, price: 28132, oldPrice: 31610, category: "Կենսաակտիվ հավելումներ", img: "images/28132.webp" },
    { id: 317, name: { am: "Վիտամին C ցինկով Նեյչրս Բաունթի դեղ 60մգ/15մգ x 60", en: "Vitamin C with Zinc", ru: "Витамин С с цинком" }, price: 16570, oldPrice: 18830, category: "Կենսաակտիվ հավելումներ", img: "images/16570.webp" },
    { id: 318, name: { am: "5-հիդրոքսիտրիպտոֆան Նեյչրս Բաունթի դեղ 100մգ", en: "5-HTP 100mg", ru: "5-HTP 100мг" }, price: 27305, oldPrice: 30680, category: "Կենսաակտիվ հավելումներ", img: "images/27305.webp" },
    { id: 319, name: { am: "Էսթեր-C Նեյչրս Բաունթի դեղ 500մգ x 60", en: "Ester-C 500mg", ru: "Эстер-C 500мг" }, price: 16358, oldPrice: 18380, category: "Կենսաակտիվ հավելումներ", img: "images/16358.webp" },
    { id: 320, name: { am: "Օմեգա 3 մինի 900մգ x 90", en: "Omega-3 Mini 900mg", ru: "Омега-3 Мини 900мг" }, price: 41896, oldPrice: 47610, category: "Կենսաակտիվ հավելումներ", img: "images/41896.webp" },
    { id: 321, name: { am: "Մագնեզիումի ցիտրատ B6 Նեյչրս Բաունթի դեղ 200մգ", en: "Magnesium Citrate with B6", ru: "Цитрат магния с B6" }, price: 19324, oldPrice: 21960, category: "Կենսաակտիվ հավելումներ", img: "images/19324.webp" },
    { id: 322, name: { am: "Օմեգա 3 դեղ 980մգ x 30", en: "Omega-3 980mg", ru: "Омега-3 980мг" }, price: 27022, oldPrice: 31060, category: "Կենսաակտիվ հավելումներ", img: "images/27022.webp" },
    { id: 323, name: { am: "Օմեգա 3 դեղ 1000մգ x 50", en: "Omega-3 1000mg", ru: "Омега-3 1000мг" }, price: 15051, oldPrice: 17300, category: "Կենսաակտիվ հավելումներ", img: "images/15051.webp" },
    { id: 324, name: { am: "Մագնեզիումի օքսիդ Նեյչրս Բաունթի դեղ 500մգ x 100", en: "Magnesium Oxide 500mg", ru: "Оксид магния 500мг" }, price: 15532, oldPrice: 17650, category: "Կենսաակտիվ հավելումներ", img: "images/15532.webp" },

    // --- ԿՈՍՄԵՏԻԿԱ ---
    { id: 401, name: { am: "Ավեն միցելյար գել դեմքի և աչքերի շուրջ զգայուն մաշկի համար 100մլ", en: "Avene Micellar Gel 100ml", ru: "Авен мицеллярный гель 100мл" }, price: 3010, oldPrice: 4300, category: "Կոսմետիկա", img: "images/gel.webp" },
    { id: 402, name: { am: "Լա Ռոշ Պոզե Լիպիկար ԱՊ+ լիպիդային շերտը վերականգնող բալզամ 400մլ", en: "La Roche-Posay Lipikar AP+ 400ml", ru: "Ля Рош Позе Липикар 400мл" }, price: 13430, oldPrice: 17000, category: "Կոսմետիկա", img: "images/ap.webp" },
    { id: 403, name: { am: "Լա Ռոշ Պոզե Անթելիոս արևապաշտպան SPF50+ դեմքի համար", en: "La Roche-Posay Anthelios SPF50+", ru: "Ля Рош Позе Антгелиос SPF50+" }, price: 10488, oldPrice: 13800, category: "Կոսմետիկա", img: "images/arev.webp" },
    { id: 404, name: { am: "Լա Ռոշ Պոզե Հիդրաֆազ HA կրեմ խիստ 72ժ խոնավեցնող", en: "La Roche-Posay Hydraphase HA", ru: "Ля Рош Позе Гидрафаз HA" }, price: 9398, oldPrice: 12700, category: "Կոսմետիկա", img: "images/krem xit.webp" },
    { id: 405, name: { am: "Վիշի Նեովադիոլ վերականգնող սնուցող գիշերային կրեմ", en: "Vichy Neovadiol Night Cream", ru: "Виши Неовадиол Ночной крем" }, price: 20440, oldPrice: 28000, category: "Կոսմետիկա", img: "images/verakangnox.webp" },
    { id: 406, name: { am: "Ավեն Հիդրանս UV-լայթ խոնավեցնող կրեմ նորմալ մաշկի համար", en: "Avene Hydrance UV-Light", ru: "Авен Гидранс UV-Лайт" }, price: 8979, oldPrice: 12300, category: "Կոսմետիկա", img: "images/xonavecnox.webp" },
    { id: 407, name: { am: "Ավեն Հիդրանս Ակվագել 50մլ", en: "Avene Hydrance Aqua-Gel 50ml", ru: "Авен Гидпанс Аква-гель" }, price: 11790, oldPrice: 13100, category: "Կոսմետիկա", img: "images/kos-50ml.webp"},
    { id: 408, name: { am: "Ավեն Հիդրանս UV-րիչ խոնավեցնող կրեմ", en: "Avene Hydrance UV-Rich", ru: "Авен Гидпанс UV" }, price: 9028, oldPrice: 12200, category: "Կոսմետիկա", img: "images/kos-uv.webp" },
    { id: 409, name: { am: "Ավեն Քլինանս Կոմեդոմեդ 30մլ", en: "Avene Cleanance Comedomed", ru: "Авен Клинанс" }, price: 9350, oldPrice: 11000, category: "Կոսմետիկա", img: "images/kos-30ml.webp" },
   { id: 410, name: { am: "Ավեն Քլինանս դիմակ դեմքի համար 50մլ", en: "Avene Cleanance Mask 50ml", ru: "Авен Клинанс маска 50мл" }, price: 7650, oldPrice: 9000, category: "Կոսմետիկա", img: "images/kos-dimak.webp" },
    { id: 411, name: { am: "Ավեն Հիալուրոն Ակտիվ B3 սերում 30մլ", en: "Avene Hyaluron Activ B3 Serum 30ml", ru: "Авен Гиалурон Актив B3 сыворотка" }, price: 15680, oldPrice: 19600, category: "Կոսմետիկա", img: "images/kos-b3.webp" },
    { id: 412, name: { am: "Ավեն Անտիրուժեր Ռոզամեդ կրեմ 30մլ", en: "Avene Antirougeurs Rosamed 30ml", ru: "Авен Антиружер Розамед" }, price: 9090, oldPrice: 10100, category: "Կոսմետիկա", img: "images/kos-roz.webp" },
    { id: 413, name: { am: "Ավեն բալզամ շրթունքների համար 4գ", en: "Avene Lip Balm 4g", ru: "Авен бальзам для губ" }, price: 3420, oldPrice: 3800, category: "Կոսմետիկա", img: "images/kos-shrt.webp" },  
    // --- ՄԱՅՐ ԵՎ ԵՐԵԽԱ ---
    { id: 501, name: { am: "Լովի սիլիկոնե դինամիկ ծծակ 0-3 ամսականի 2հատ", en: "Lovi Silicone Teat 0-3m 2pcs", ru: "Lovi силиконовая соска 0-3м 2шт" }, price: 3060, oldPrice: 5100, category: "Մայր և երեխա", img: "images/cckal.webp" },
    { id: 502, name: { am: "Լովի ապակե շիշ տղաների համար 0 ամսականից 150մլ", en: "Lovi Glass Bottle 150ml", ru: "Lovi стеклянная бутылочка 150мл" }, price: 4530, oldPrice: 7550, category: "Մայր և երեխա", img: "images/150ml.webp" },
    { id: 503, name: { am: "Լովի շիշ թրենդս 3 ամսականից 240մլ", en: "Lovi Bottle Trends 240ml", ru: "Lovi Бутылочка Тренды 240мл" }, price: 3090, oldPrice: 5150, category: "Մայր և երեխա", img: "images/240ml.webp" },
    { id: 504, name: { am: "Բաբուշկինո Լուկոշկո ծիրանի խյուս 4ամս. 100գ", en: "Babushkino Lukoshko Apricot Puree", ru: "Бабушкино Лукошко Абрикос" }, price: 360, oldPrice: 600, category: "Մայր և երեխա", img: "images/4 amsakan.webp" },
    { id: 505, name: { am: "Բաբուշկինո Լուկոշկո տավարի մսով խյուս 6 ամս.", en: "Babushkino Lukoshko Beef Puree", ru: "Бабушкино Лукошко Говядина" }, price: 625, oldPrice: 1250, category: "Մայր և երեխա", img: "images/6 amsakan.webp" },
    { id: 506, name: { am: "Դանալակ 3 Գոլդ կաթնային խառնուրդ 12-36ամս. 400գ", en: "Danalac 3 Gold Formula 400g", ru: "Danalac 3 Gold Смесь 400г" }, price: 11040, oldPrice: 16000, category: "Մայր և երեխա", img: "images/12-36 amsakan.webp" },
    { id: 507, name: { am: "Բամբո Նատուր N3 4-8կգ x 52հատ", en: "Bambo Nature N3 52pcs", ru: "Бамбо Натур N3" }, price: 7315, oldPrice: 9500, category: "Մայր և երեխա", img: "images/pamp.webp" },
    { id: 508, name: { am: "Անձեռոցիկ թաց մանկական Բամբո Նատուր 80հատ", en: "Bambo Nature Wet Wipes 80pcs", ru: "Влажные салфетки Bambo" }, price: 1320, oldPrice: 1650, category: "Մայր և երեխա", img: "images/pamp-2.webp" },
    { id: 509, name: { am: "Բամբո Նատուր N4 7-12կգ x 48հատ", en: "Bambo Nature N4 48pcs", ru: "Бамбо Натур N4" }, price: 7315, oldPrice: 9500, category: "Մայր և երեխա", img: "images/pamp-3.webp" },
    { id: 510, name: { am: "Մուստելա մարմնի և մազերի գել լվացվող 500մլ", en: "Mustela Gentle Cleansing Gel 500ml", ru: "Мустела очищающий гель" }, price: 9483, oldPrice: 10900, category: "Մայր և երեխա", img: "images/must.webp" },
    { id: 511, name: { am: "Մուստելա լոգանքի գել գերզգայուն մաշկի համար 300մլ", en: "Mustela Soothing Cleansing Gel 300ml", ru: "Мустела гель для чувствительной кожи" }, price: 8366, oldPrice: 9400, category: "Մայր և երեխա", img: "images/man-gel2.webp" },
    { id: 512, name: { am: "Մուստելա մանկական դեմքի խոնավեցնող կրեմ 40մլ", en: "Mustela Hydra Bebe Facial Cream 40ml", ru: "Мустела увлажняющий крем для лица" }, price: 5280, oldPrice: 6000, category: "Մայր և երեխա", img: "images/man xon.webp" },
    { id: 513, name: { am: "Մուստելա մանկական կրեմ դեմքի սնուցող չոր մաշկի համար", en: "Mustela Nourishing Cream with Cold Cream", ru: "Мустела питательный крем" }, price: 5040, oldPrice: 5600, category: "Մայր և երեխա", img: "images/man sn.webp" },
    { id: 514, name: { am: "Մուստելա գել լվացվելու պաշտպանիչ ինտիմ հիգիենայի համար", en: "Mustela Intimate Cleansing Gel", ru: "Мустела гель для интимной гигиены" }, price: 8100, oldPrice: 9000, category: "Մայր և երեխա", img: "images/poq.webp" },

    // --- ԲԺՇԿԱԿԱՆ ՍԱՐՔԱՎՈՐՈՒՄՆԵՐ ---
    { id: 801, name: { am: "Նեբուլայզեր Բի. Վելլ PRO-110", en: "Nebulizer B.Well PRO-110", ru: "Небулайзер B.Well PRO-110" }, price: 22600, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/22600.webp"},
    { id: 802, name: { am: "Նեբուլայզեր Բի. Վելլ WN-117", en: "Nebulizer B.Well WN-117", ru: "Небулайзер B.Well WN-117" }, price: 26400, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/26400.webp"},
    { id: 803, name: { am: "Տոնոմետր ավտոմատ Բի. Վելլ PRO-33 **", en: "Blood Pressure Monitor PRO-33", ru: "Тонометр B.Well PRO-33" }, price: 16800, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/16800.webp"},
    { id: 804, name: { am: "Տոնոմետր ավտոմատ Բի. Վելլ PRO-36 ադապտերով**", en: "Blood Pressure Monitor PRO-36", ru: "Тонометр B.Well PRO-36" }, price: 24900, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/24900.webp"},
    { id: 805, name: { am: "Տոնոմետր մեխ. Ստանդարտ Բի. Վելլ MED-63", en: "Manual BP Monitor MED-63", ru: "Тонометр мех. MED-63" }, price: 7200, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/7200.webp"},
    { id: 807, name: { am: "Տոնոմետր ավտոմատ Բի. Վելլ PRO-33 ադապտերով", en: "BP Monitor PRO-33 with Adapter", ru: "Тонометр PRO-33 с адаптером" }, price: 21500, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/21500.webp"},
    { id: 808, name: { am: "Տոնոմետր մեխ. Ստանդարտ Բի. Վելլ MED-62", en: "Manual BP Monitor MED-62", ru: "Тонометр мех. MED-62" }, price: 6800, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/6800.webp"},
    { id: 809, name: { am: "Ջերմաչափ թվային Բի. Վելլ WT-03", en: "Digital Thermometer WT-03", ru: "Термометр WT-03" }, price: 2500, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/2500.webp"},
    { id: 810, name: { am: "Նեբուլայզեր Բի. Վելլ WN-118", en: "Nebulizer B.Well WN-118", ru: "Небулайзер B.Well WN-118" }, price: 23800, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/23800.webp"},
    { id: 811, name: { am: "Տոնոմետր ավտոմատ Բի. Վելլ PRO-35 ադապտերով", en: "BP Monitor PRO-35 with Adapter", ru: "Тонометр PRO-35 с адаптером" }, price: 24500, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/24500.webp"},
    { id: 812, name: { am: "Ջերմաչափ թվային WT-06 նապաստակ **", en: "Digital Thermometer WT-06 Rabbit", ru: "Термометр WT-06 Зайчик" }, price: 3600, oldPrice: 0, category: "Բժշկական սարքավորումներ", img: "images/3600.webp"},

    // --- ՀԻԳԻԵՆԱՅԻ ՊԱՐԱԳԱՆԵՐ ---
    { id: 901, name: { am: "Ատամի խոզանակ Վաթեր Դենտ փափուկ 4640", en: "Water Dent Soft 4640", ru: "Щетка Water Dent" }, price: 1185, oldPrice: 1500, category: "Հիգիենայի պարագաներ", img: "images/1185.webp" },
    { id: 902, name: { am: "Ատամի խոզանակ Գլոբալ Ուայթ կոշտ 1740", en: "Global White Hard 1740", ru: "Щетка Global White" }, price: 1185, oldPrice: 1500, category: "Հիգիենայի պարագաներ", img: "images/11852.webp" },
    { id: 903, name: { am: "Բերանի խոռոչը սպիտակեցնող փրփուր մանկական Վաթեր...", en: "Water Dent Kids Foam", ru: "Пенка Water Dent" }, price: 1912, oldPrice: 2390, category: "Հիգիենայի պարագաներ", img: "images/1912.webp" },
    { id: 904, name: { am: "Բերանի խոռոչի ողողման հեղուկ Գլոբալ Ուայթ...", en: "Global White Mouthwash", ru: "Ополаскиватель GW" }, price: 1279, oldPrice: 1620, category: "Հիգիենայի պարագաներ", img: "images/12792.webp" },
    { id: 905, name: { am: "Ատամները սպիտակեցնող ժապավեն Գլոբալ Ուայթ 2 զույգ", en: "GW Whitening Strips 2 pairs", ru: "Полоски GW 2 пары" }, price: 2100, oldPrice: 0, category: "Հիգիենայի պարագաներ", img: "images/21002.webp"},
    { id: 906, name: { am: "Ատամները սպիտակեցնող մատիտ Գլոբալ Ուայթ 5մլ", en: "GW Whitening Pen 5ml", ru: "Карандаш GW" }, price: 2133, oldPrice: 2700, category: "Հիգիենայի պարագաներ", img: "images/2133.webp" },
    { id: 907, name: { am: "Ատամի մածուկ Գլոբալ Ուայթ Ռեմիներալիզացնող 100գր", en: "GW Remineralizing 100g", ru: "Паста GW" }, price: 1485, oldPrice: 1880, category: "Հիգիենայի պարագաներ", img: "images/14854.webp" },
    { id: 908, name: { am: "Ատամի թել Գլոբալ Ուայթ ձմերուկի համով 50մ", en: "GW Dental Floss Watermelon", ru: "Нить GW" }, price: 1624, oldPrice: 2030, category: "Հիգիենայի պարագաներ", img: "images/16242.webp" },
    { id: 909, name: { am: "Բերանի թարմեցուցիչ Գլոբալ Ուայթ ձմերուկի համով", en: "GW Mouth Freshener", ru: "Освежитель GW" }, price: 1374, oldPrice: 1740, category: "Հիգիենայի պարագաներ", img: "images/13742.webp" },
    { id: 910, name: { am: "Ատամները սպիտակեցնող ժապավեն Գլոբալ Ուայթ 7 զույգ", en: "GW Whitening Strips 7 pairs", ru: "Полоски GW 7 пар" }, price: 4732, oldPrice: 5990, category: "Հիգիենայի պարագաներ", img: "images/4732.webp" },

    // --- ՍՆՈՒՆԴ ---
    { id: 1001, name: { am: "Դանալակ 1 Ինֆանտ կաթնային խառնուրդ 0-6ամսական 800գր", en: "Danalac 1 Infant 0-6m 800g", ru: "Даналак 1 Инфант 0-6мес. 800г" }, price: 12000, oldPrice: 15000, category: "Սնունդ", img: "images/12002.webp" },
    { id: 1002, name: { am: "Դանալակ թխվածքաբլիթ Բանան 6ամսականից 120գր", en: "Danalac cookies Banana 6m+ 120g", ru: "Даналак печенье Банан с 6мес, 120г" }, price: 1422, oldPrice: 1800, category: "Սնունդ", img: "images/1422.webp" },
    { id: 1004, name: { am: "Դանալակ 1 Գոաթ կաթնային խառնուրդ այծի կաթի հիմքով 0-6ամսական 400գր", en: "Danalac 1 Goat Infant 0-6m 400g", ru: "Даналак 1 Гоат Инфант 0-6мес. 400г" }, price: 12640, oldPrice: 16000, category: "Սնունդ", img: "images/12640.webp" },
    { id: 1006, name: { am: "Դանալակ 1 Ինֆանտ կաթնային խառնուրդ 0-6ամսական 400գր", en: "Danalac 1 Infant 0-6m 400g", ru: "Даналак 1 Инфант 0-6мес. 400г" }, price: 4960, oldPrice: 6200, category: "Սնունդ", img: "images/4960.webp" },
    { id: 1010, name: { am: "Դանալակ 3 Գոլդ կաթնային խառնուրդ 12-36ամսական 400գր", en: "Danalac 3 Gold 12-36m 400g", ru: "Даналак 3 Голд 12-36мес. 400г" }, price: 5658, oldPrice: 8200, category: "Սնունդ", img: "images/49602.webp" },
    { id: 1012, name: { am: "Դանալակ թխվածքաբլիթ Կակաո 6ամսականից 120գրամ", en: "Danalac baby cookies Cocoa 6m+ 120g", ru: "Даналак печенье Какао с 6мес, 120г" }, price: 1422, oldPrice: 1800, category: "Սնունդ", img: "images/14222.webp" },
    { id: 1014, name: { am: "Դանալակ 2 Գոլդ կաթնային խառնուրդ 6-12ամսական 800գրամ", en: "Danalac 2 milk formula 6-12 months 800g", ru: "Даналак 2 Голд 6-12мес. 800г" }, price: 12800, oldPrice: 16000, category: "Սնունդ", img: "images/12800.webp" },
    { id: 1016, name: { am: "Դանալակ 2 կաթնային խառնուրդ 6-12ամսական 400գրամ", en: "Danalac 2 milk formula 6-12 months 400g", ru: "Даналак 2 мол.смесь 6-12мес. 400г" }, price: 4960, oldPrice: 6200, category: "Սնունդ", img: "images/128002.webp" },
    { id: 1018, name: { am: "Դանալակ 1 Գոլդ կաթնային խառնուրդ 0-6ամսական 800գրամ", en: "Danalac 1 Gold milk formula 0-6 months 800g", ru: "Даналак 1 Голд 0-6мес. 800г" }, price: 11200, oldPrice: 16000, category: "Սնունդ", img: "images/11200.webp" },
    { id: 1022, name: { am: "Դանալակ 3 Գոաթ կաթնային խառնուրդ այծի կաթի հիմքով 12-36ամսական 800գր", en: "Danalac 3 Goat 12-36m 800g", ru: "Даналак 3 Гоат 12-36мес. 800г" }, price: 22800, oldPrice: 28500, category: "Սնունդ", img: "images/11040.webp" }
];

function getCombinedDatabase() {
    return [
        ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : []),
        ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : []),
        ...(typeof medicinesData !== 'undefined' ? medicinesData : [])
    ];
}

// 2. Ֆունկցիաներ
function openLogin() {
    document.getElementById('loginModal').classList.add('active');
    // Կանչում ենք թարգմանությունը, որ բացվելիս ճիշտ լեզվով լինի
    changeLanguage(currentLang); 
}

function closeLogin() {
    document.getElementById('loginModal').classList.remove('active');
}
function updateTexts(lang) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Եթե էլեմենտը span է կամ ունի սովորական տեքստ
            element.innerText = translations[lang][key];
        }
    });
}
function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;

    if (!email || !pass) {
        alert("Լրացրեք բոլոր դաշտերը");
        return;
    }

    // Սիմվոլիկ մուտք
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userEmail', email);
    
    alert("Բարի գալուստ");
    closeLogin();
    location.reload(); // Թարմացնում ենք էջը, որ "Մուտք" կոճակը փոխվի
}
// Փոխել Մուտքի և Գրանցման միջև
function showAuth(type) {
    if (type === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
        document.getElementById('tabLogin').classList.add('active');
        document.getElementById('tabRegister').classList.remove('active');
    } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
        document.getElementById('tabLogin').classList.remove('active');
        document.getElementById('tabRegister').classList.add('active');
    }
}

// Գրանցման ֆունկցիա
function handleRegister() {
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;

    if (!name || !email || !pass) {
        alert("Խնդրում ենք լրացնել բոլոր դաշտերը");
        return;
    }

    // Պահում ենք տվյալները (սիմվոլիկ բազա)
    const newUser = { name, email, pass };
    localStorage.setItem('registeredUser', JSON.stringify(newUser));
    
    alert("Շնորհավորում ենք, Դուք հաջողությամբ գրանցվել եք:");
    showAuth('login'); // Գրանցվելուց հետո տանում ենք մուտքի բաժին
}
let markerGroup;
// --- ԼԵԶՎԻ ՍԱՀՄԱՆՈՒՄ (ՊԱՐՏԱԴԻՐ Է ԳՐԵԼ ՍԿԶԲՈՒՄ) ---
function getFlagByLang(lang) {
    const flags = {
        am: 'https://flagcdn.com/w40/am.png',
        en: 'https://flagcdn.com/w40/gb.png',
        ru: 'https://flagcdn.com/w40/ru.png'
    };
    return flags[lang] || flags['am'];
}

// --- ԼԵԶՎԻ ՍԱՀՄԱՆՈՒՄ (ՊԱՐՏԱԴԻՐ Է ԳԼՈԲԱԼ) ---

document.addEventListener('DOMContentLoaded', () => {
    applyTranslations(); // Էջը բացվելիս միանգամից թարգմանիր
    renderCategories();
    // Անմիջապես թարմացնում ենք դրոշը ըստ պահպանված լեզվի
    const flagImg = document.getElementById('current-flag');
    if (flagImg) {
        flagImg.src = getFlagByLang(currentLang);
    }

    // Թարգմանում ենք ամբողջ UI-ը
    updateUI();
    updateLanguageUI();

    // Մնացած լոգիկան (կատեգորիաներ, զամբյուղ և այլն)
    const savedCategory = localStorage.getItem('selectedCategory');
    if (savedCategory) {
        loadCategory(savedCategory);
        localStorage.removeItem('selectedCategory');
    }

    if (document.getElementById('sidebar-list')) renderSidebar(); 
    if (typeof renderHomeSections === "function") renderHomeSections();
    if (typeof updateCartCount === 'function') updateCartCount();
    if (typeof updateCartUI === "function") updateCartUI();
});
// --- 5. ՈՐՈՆՄԱՆ ԻՆՊՈՒՏԻ ԻՐԱԴԱՐՁՈՒԹՅՈՒՆ ---
// 1. Ստուգում ենք, որ Input-ը կա
const mainSearchInput = document.getElementById('search-input');

if (mainSearchInput) {
    mainSearchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();
        const dropdown = document.getElementById('searchResultsDropdown');
        
        // Եթե դատարկ է կամ 1 տառ է, փակում ենք dropdown-ը
        if (query.length < 2) {
            if (dropdown) dropdown.style.display = 'none';
            return;
        }

        // 2. Ֆիլտրում ենք medicineDatabase-ը (քո ուղարկած բազան)
        const results = medicineDatabase.filter(p => {
            const nameAm = p.name?.am ? p.name.am.toLowerCase() : "";
            const nameEn = p.name?.en ? p.name.en.toLowerCase() : "";
            const nameRu = p.name?.ru ? p.name.ru.toLowerCase() : "";
            
            return nameAm.includes(query) || nameEn.includes(query) || nameRu.includes(query);
        }).slice(0, 10); // Վերցնում ենք առաջին 10 արդյունքը

        // 3. Ցուցադրում ենք արդյունքները
        if (dropdown) {
            if (results.length > 0) {
                dropdown.innerHTML = results.map(item => `
                    <div class="dropdown-item d-flex align-items-center p-2 border-bottom" 
                         style="cursor: pointer;" 
                         onclick="selectSuggestion(${item.id})">
                        <img src="${item.img}" width="40" height="40" class="me-3 rounded-circle" style="object-fit: cover;">
                        <div>
                            <div class="fw-bold small text-dark">${item.name.am}</div>
                            <div class="text-muted" style="font-size: 0.75rem;">${item.category}</div>
                            <div class="text-success fw-bold small">${item.price.toLocaleString()} ֏</div>
                        </div>
                    </div>
                `).join('');
                dropdown.style.display = 'block';
            } else {
                dropdown.innerHTML = '<div class="p-3 text-muted">Արդյունք չկա</div>';
                dropdown.style.display = 'block';
            }
        }
    });

}

// --- SIDEBAR-Ի ՌԵՆԴԵՐ ---
function renderSidebar() {
    const sidebarList = document.getElementById('sidebar-list');
    if (!sidebarList || typeof categories === 'undefined') return;

    sidebarList.innerHTML = categories.map(cat => {
        // Ապահովագրում ենք, որ անունը undefined չլինի
        const catName = cat[currentLang] || cat['am'] || "Անուն չկա";
        return `
            <div class="sidebar-item" onclick="loadCategory('${cat.am}')">
                <span>${catName}</span>
                <i class="bi bi-chevron-right"></i>
            </div>
        `;
    }).join('');
}
function changeLanguage(lang) {
    // 1. Պահպանում ենք ընտրված լեզուն
    localStorage.setItem('lang', lang);
    
    // 2. Անմիջապես կիրառում ենք թարգմանությունները առանց refresh-ի
    applyTranslations();
    
    // 3. (Optional) Թարմացնում ենք դրոշի պատկերը կամ տեքստը կոճակի վրա
    updateLangIcon(lang);

    // 2. Ստեղծում ենք համապատասխանություն (HTML ID -> Translation Key)
    const mapping = {
        'text-categories': 'categoriesBtn',
        'search-input': 'searchPlaceholder', // Placeholder-ի համար
        'text-compare': 'compare',
        'text-cart': 'cart',
        'text-profile': 'profile',
        'sidebar-title-text': 'sidebarTitle',
        'text-sidebarTitle': 'cartTitle',
        'text-clearCart': 'clearCart',
        'text-total': 'total',
        'text-checkout': 'checkout',
        'banner-1-title': 'banner1Title',
        'banner-1-btn': 'banner1Btn',
        'cart-title-text': 'cartTitle',
        'banner-2-title': 'banner2Title',
        'banner-2-btn': 'banner2Btn',
        'home-cosmetics-title': 'cosmetics',
        'home-mother-title': 'motherAndChild',
        'view-all-cosmetics': 'viewAll',
        'view-all-mother': 'viewAll',
        'footer-subscribe-title': 'footer-subscribe-title',
        'footer-subscribe-desc': 'footer-subscribe-desc',
        'footer-email-input': 'emailPlaceholder', // Placeholder-ի համար
        'text-follow-us': 'followUs',
        'footer-col1-title': 'footer-col1-title',
        'link-how-to-buy': 'howToBuy',
        'link-faq': 'faq',
        'link-pharmacies': 'pharmacies',
        'link-payment': 'payment',
        'footer-col2-title': 'col2',
        'link-offer': 'offer',
        'link-privacy': 'privacy',
        'link-wholesale': 'wholesale',
        'link-blog': 'blog',
        'footer-col3-title': 'col3',
        'link-about': 'link-about',
        'link-jobs': 'jobs',
        'link-license': 'license',
        'link-contact': 'contact',
        'footer-col4-title': 'col4',
        'text-address': 'address',
        'text-back': 'back',
        'text_profile': 'profile'
    };

    // 3. Ֆունկցիա, որը թարմացնում է բոլոր տեքստերը
    for (let id in mapping) {
        const element = document.getElementById(id);
        const key = mapping[id];
        
        if (element && translations[lang][key]) {
            const translationText = translations[lang][key];

            // Եթե input է, փոխում ենք placeholder-ը
            if (element.tagName === 'INPUT') {
                element.placeholder = translationText;
            } else {
                // Մնացած դեպքերում փոխում ենք տեքստը
                element.innerHTML = translationText;
            }
        }
    }
    renderCategories();
    if (typeof loadHomeProducts === "function") {
        loadHomeProducts(); 
    }
    if (document.getElementById('category-view').style.display !== 'none') {
        const currentCatTitle = document.getElementById('category-title').innerText;
        // Կարող ես կանչել քո category render ֆունկցիան
    }

    // 4. Փոխում ենք ընտրված լեզվի դրոշակը (current-flag ID-ով)
    const flagImg = document.getElementById('current-flag');
    if (flagImg) {
        if (lang === 'am') flagImg.src = "https://flagcdn.com/w40/am.png";
        if (lang === 'en') flagImg.src = "https://flagcdn.com/w40/gb.png";
        if (lang === 'ru') flagImg.src = "https://flagcdn.com/w40/ru.png";
    }

    // 5. Եթե ունես ապրանքների ցուցակ, վերանկարիր դրանք նոր լեզվով
    if (typeof renderProducts === "function") {
        renderProducts(); // Սա կկանչի քո ապրանքների թարմացումը
    }
}
function renderProducts(productsToRender, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = "";

    productsToRender.forEach(product => {
        const div = document.createElement('div');
        div.className = "col-6 col-md-4 col-lg-3 mb-4";
        
        // Այստեղից հանված է onclick="openProductDetail"
        div.innerHTML = `
            <div class="product-card p-3 shadow-sm rounded-4 bg-white text-center h-100">
                <img src="${product.img}" class="img-fluid mb-3 rounded-3" style="height: 150px; object-fit: contain;">
                <h6 class="fw-bold text-dark text-truncate">
                    ${(typeof product.name === 'object') ? (product.name[currentLang] || product.name['am']) : product.name}
                </h6>
                <p class="text-success fw-bold mb-2">${product.price.toLocaleString()} ֏</p>
                
                <button class="btn btn-outline-success btn-sm w-100 rounded-pill" onclick="addToCart(${product.id})">
                    <i class="bi bi-cart-plus"></i> Ավելացնել զամբյուղ
                </button>
            </div>
        `;
        grid.appendChild(div);
    });
}
function openDetails(productId) {
    const allProducts = [
        ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : []),
        ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : []),
        ...(typeof medicinesData !== 'undefined' ? medicinesData : [])
    ];

    const product = allProducts.find(p => p.id == productId);

    if (product) {
        // Լեզվի որոշում
        let langIdx = (currentLang === 'ru') ? 1 : (currentLang === 'en' ? 2 : 0);
        let displayName = (product.tags && product.tags[langIdx]) ? product.tags[langIdx] : product.name;

        // Լցնում ենք տվյալները
        document.getElementById('modal-name').innerText = displayName;
        document.getElementById('modal-price').innerText = product.price.toLocaleString() + " ֏";
        document.getElementById('modal-img').src = product.img || product.image || 'assets/pill-icon.png';
        document.getElementById('modal-desc').innerText = product.description || "Տեղեկատվությունը բացակայում է:";
        
        // Պահում ենք ID-ն կոճակի համար
        window.selectedProductId = productId;

        // Ցուցադրում ենք modal-ը
        document.getElementById('detailsModal').classList.add('active');
        const categoryView = document.getElementById('category-view');
    if (categoryView && categoryView.style.display === 'block') {
        lastCategory = true; // Նշում ենք, որ կատեգորիայից ենք եկել
    } else {
        lastCategory = false; // Նշում ենք, որ գլխավոր էջից ենք եկել
    }

    // Թաքցնում ենք ամեն ինչ և բացում ապրանքը
    document.getElementById('home-view').style.display = 'none';
    if (categoryView) categoryView.style.display = 'none';
    document.getElementById('product-details-view').style.display = 'block';
    
    window.scrollTo(0, 0);
    }
}
function applyTranslations() {
    const lang = currentLang || localStorage.getItem('lang') || 'am';
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        
        if (translations[lang] && translations[lang][key]) {
            const translation = translations[lang][key];

            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } else {
                el.innerText = translation;
            }
        }
    });
}
function updateFlag(lang) {
    // Գտնում ենք դրոշի նկարը dropdown-ի ներսում
    const mainFlag = document.querySelector('#languageDropdown img'); 
    
    if (mainFlag) {
        // Փոխում ենք նկարի src-ն ըստ ընտրված լեզվի
        if (lang === 'am') {
            mainFlag.src = 'images/flags/am.png';
        } else if (lang === 'ru') {
            mainFlag.src = 'images/flags/ru.png';
        } else if (lang === 'en') {
            mainFlag.src = 'images/flags/en.png';
        }
    }
}
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    // 1. Թարգմանում ենք ստատիկ տեքստերը (Header, Footer)
    applyTranslations(); 

    // 2. Փոխում ենք դրոշի նկարը
    updateFlag(lang); 
    location.reload();

    // 3. Վերանկարում ենք գլխավոր էջի ապրանքները
    if (typeof renderAllProducts === "function") {
        renderAllProducts(); 
    }

    // 4. Եթե ունես կատեգորիաների մենյու, այն նույնպես պետք է թարմացվի
    if (typeof renderCategories === "function") {
        renderCategories();
    }

    // 5. Եթե բաց է ապրանքի մանրամասն էջը, թարմացնում ենք նաև դա
    const detailsView = document.getElementById('product-details-view');
    if (detailsView && detailsView.style.display === 'block') {
        // Օգտագործում ենք վերջին տեսած ապրանքի ID-ն
        const currentProductId = parseInt(document.getElementById('detail-id')?.value); 
        if (currentProductId) openProductDetail(currentProductId);
    }

    console.log("Լեզուն փոխվեց և էջը թարմացվեց դինամիկ:", lang);
}
function openProductDetail(productId) {
    console.log("Բացվում է ապրանքը ID-ով:", productId);

    // 1. Միավորում ենք բոլոր բազաները (ստուգիր, որ անունները համապատասխանեն քո ֆայլի հետ)
    const allProducts = [
        ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : []),
        ...(typeof products !== 'undefined' ? products : []),
        ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : [])
    ];

    // 2. Գտնում ենք ապրանքը
    const product = allProducts.find(p => p.id == productId);

    if (!product) {
        console.error("Ապրանքը չգտնվեց բազայում!");
        return;
    }

    // 3. ԿԱՐԵՎՈՐ. Հիշում ենք՝ արդյոք կատեգորիայի էջից ենք մտել
    const categoryView = document.getElementById('category-view');
    const categoryTitle = document.getElementById('category-title');
    
    if (categoryView && categoryView.style.display === 'block') {
        // Եթե կատեգորիան բաց է, նշում ենք activeCat-ի մեջ
        categoryTitle.dataset.activeCat = categoryTitle.innerText;
    } else {
        // Եթե գլխավոր էջից ենք մտել, մաքրում ենք, որ իմանանք հետ գնալիս showHome() կանչենք
        categoryTitle.dataset.activeCat = "";
    }

    // 4. Լցնում ենք տվյալները HTML-ի մեջ
    const lang = currentLang || 'am';
    
    // Նկար և Գին
    if (document.getElementById('detail-img')) document.getElementById('detail-img').src = product.img || product.image;
    if (document.getElementById('detail-price')) document.getElementById('detail-price').innerText = (product.price || 0).toLocaleString() + " ֏";
    
    // Անուն (ստուգում ենք թարգմանությունը)
    const name = (typeof product.name === 'object') ? (product.name[lang] || product.name['am']) : product.name;
    if (document.getElementById('detail-name')) document.getElementById('detail-name').innerText = name;

    // Բնութագրեր (Կատեգորիա, Երկիր, Արտադրող)
    const getVal = (field) => {
        if (!field) return "---";
        return (typeof field === 'object') ? (field[lang] || field['am']) : field;
    };

    if (document.getElementById('detail-category')) document.getElementById('detail-category').innerText = getVal(product.category);
    if (document.getElementById('detail-country')) document.getElementById('detail-country').innerText = getVal(product.country);
    if (document.getElementById('detail-manufacturer')) document.getElementById('detail-manufacturer').innerText = getVal(product.manufacturer);

    // 5. ԹԱՔՑՆՈՒՄ ԵՆՔ ԲՈԼՈՐ ԲԱԺԻՆՆԵՐԸ (որ հետո դատարկ չլինի)
    document.getElementById('home-view').style.display = 'none';
    
    if (document.getElementById('top-banner-area')) {
        document.getElementById('top-banner-area').style.display = 'none';
    }
    
    if (categoryView) {
        categoryView.style.display = 'none';
    }

    // 6. ՑՈՒՅՑ ԵՆՔ ՏԱԼԻՍ ՄԱՆՐԱՄԱՍՆԵՐԸ
    document.getElementById('product-details-view').style.display = 'block';
applyTranslations();
    window.scrollTo(0, 0);
}
// Սլայդերի ավտոմատ աշխատանքի համար
let sliderInterval = setInterval(() => {
    if (typeof changeSlide === 'function') {
        changeSlide(1);
    }
}, 5000); // 5000 միլիվայրկյան = 5 վայրկյան

// Եթե օգտատերը ձեռքով է սեղմում կոճակը, ժամանակը վերսկսվում է
function resetSliderTimer() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}
// 3. Կոճակների կապը (Միայն մեկ անգամ)
const setupLangButtons = () => {
    const btns = {
        'lang-am': 'am',
        'lang-ru': 'ru',
        'lang-en': 'en'
    };

    for (let id in btns) {
        const btn = document.getElementById(id);
        if (btn) {
            btn.onclick = () => setLanguage(btns[id]);
        }
    }
};

setupLangButtons();

// 2. Կոճակների կապը (Event Listeners) անվտանգ ձևով
const btnAm = document.getElementById('lang-am');
const btnRu = document.getElementById('lang-ru');
const btnEn = document.getElementById('lang-en');

if (btnAm) btnAm.onclick = () => setLanguage('am');
if (btnRu) btnRu.onclick = () => setLanguage('ru');
if (btnEn) btnEn.onclick = () => setLanguage('en');
function updateStaticTexts(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        
        if (translations[lang] && translations[lang][key]) {
            const translation = translations[lang][key];

            // Եթե տարրը input է, թարգմանում ենք placeholder-ը
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translation;
            } 
            // Մնացած բոլոր դեպքերում փոխում ենք տեքստը
            else {
                el.innerText = translation;
            }
        }
    });
}
function updateUI() {
    const t = translations[currentLang];
    if (!t) return;

    // --- 1. Գլխավոր էջի բաժինների վերնագրեր ---
    const cosmeticsTitle = document.getElementById('home-cosmetics-title');
    if (cosmeticsTitle) cosmeticsTitle.innerText = t.cosmetics;

    const motherTitle = document.getElementById('home-mother-title');
    if (motherTitle) motherTitle.innerText = t.motherAndChild;

    const compareBtn = document.getElementById('text-compare');
    if (compareBtn) compareBtn.innerText = t.compare;

    // --- 2. Որոնման և Համեմատման հատված (Compare Page) ---
    const searchBtn = document.querySelector('.search-section h4');
    if (searchBtn) {
        searchBtn.innerHTML = `<i class="bi bi-search-heart"></i> ${t.bestPrice}`;
    }
    // updateUI ֆունկցիայի ներսում ավելացրու սա.
const toastMsg = document.getElementById('toast-message');
if (toastMsg) toastMsg.innerText = t.addedToCart || "Ապրանքը ավելացվեց զամբյուղ:";

    const compareInput = document.getElementById('compare');
    if (compareInput) {
        compareInput.placeholder = t.comparePlaceholder;
    }
    

    // --- 3. Քարտեզի հատված ---

    // Քարտեզի տեքստերի թարգմանություն
const mapTitle = document.getElementById('text-pharmacyMap');
if (mapTitle) mapTitle.innerText = t.pharmacyMap;

const mapDesc = document.getElementById('text-selectPharmacy');
if (mapDesc) mapDesc.innerText = t.selectPharmacy;

// Եթե քարտեզը դեռ դատարկ է (iframe-ը չկա), թարգմանում ենք նաև ներսի տեքստը
const mapPlaceholder = document.querySelector('#map-iframe-container p');
if (mapPlaceholder) mapPlaceholder.innerText = t.mapPlaceholder;
    // --- 4. Զամբյուղի (Cart Offcanvas) տարրեր ---
    const cartTitleEl = document.getElementById('cart-offcanvas-title');
    if (cartTitleEl) cartTitleEl.innerText = t.cartTitle;

    const checkoutBtn = document.getElementById('text-checkout');
    if (checkoutBtn) checkoutBtn.innerText = t.checkout;

    const clearBtn = document.getElementById('text-clearCart');
    if (clearBtn) clearBtn.innerHTML = `<i class="bi bi-trash3"></i> ${t.clearCart}`;

    const totalLabel = document.getElementById('text-total');
    if (totalLabel) totalLabel.innerText = t.total;

    // --- 5. Header և Նավիգացիա ---
    const locText = document.getElementById('text-location');
    if (locText) locText.innerText = t.location;

    const catText = document.getElementById('text-categories');
    if (catText) catText.innerText = t.categoriesBtn;

    const searchInp = document.getElementById('search-input');
    if (searchInp) searchInp.placeholder = t.searchPlaceholder;

    const cartText = document.getElementById('text-cart');
    if (cartText) cartText.innerText = t.cart;

    const profText = document.getElementById('text-profile');
    if (profText) profText.innerText = t.profile;

    const backText = document.getElementById('text-back');
    if (backText) backText.innerHTML = `<i class="bi bi-arrow-left"></i> ${t.back}`;

    const sideTitle = document.getElementById('sidebar-title-text');
    if (sideTitle) sideTitle.innerText = t.sidebarTitle;

    // --- 6. Սլայդերի (Banner) տեքստեր ---
    if (document.getElementById('banner-1-title')) document.getElementById('banner-1-title').innerHTML = t.banner1Title;
    if (document.getElementById('banner-1-btn')) document.getElementById('banner-1-btn').innerText = t.banner1Btn;
    if (document.getElementById('banner-2-title')) document.getElementById('banner-2-title').innerHTML = t.banner2Title;
    if (document.getElementById('banner-2-btn')) document.getElementById('banner-2-btn').innerText = t.banner2Btn;

    // --- 7. Footer բաժին ---
    if (document.getElementById('footer-subscribe-title')) document.getElementById('footer-subscribe-title').innerText = t.subscribeTitle;
    if (document.getElementById('footer-subscribe-desc')) document.getElementById('footer-subscribe-desc').innerText = t.subscribeDesc;
    if (document.getElementById('footer-email-input')) document.getElementById('footer-email-input').placeholder = t.emailPlaceholder;
    if (document.getElementById('text-follow-us')) document.getElementById('text-follow-us').innerText = t.followUs;

    // Footer սյունակներ
    const footerLinks = {
        'footer-col1-title': t.col1, 'link-how-to-buy': t.howToBuy, 'link-faq': t.faq, 'link-pharmacies': t.pharmacies, 'link-payment': t.payment,
        'footer-col2-title': t.col2, 'link-offer': t.offer, 'link-privacy': t.privacy, 'link-wholesale': t.wholesale, 'link-blog': t.blog,
        'footer-col3-title': t.col3, 'link-about': t.about, 'link-jobs': t.jobs, 'link-license': t.license, 'link-contact': t.contact,
        'footer-col4-title': t.col4, 'text-address': t.address
    };

    for (let id in footerLinks) {
        const el = document.getElementById(id);
        if (el) el.innerText = footerLinks[id];
    }

    // --- 8. Ընդհանուր կոճակներ ---
    document.querySelectorAll('.view-all-btn').forEach(btn => {
        btn.innerHTML = `${t.viewAll} <i class="bi bi-chevron-right"></i>`;
    });

    // Թարմացնում ենք զամբյուղի UI-ը, եթե ֆունկցիան կա
    if (typeof updateCartUI === "function") updateCartUI();
}
   function createProductCard(p) {
    const t = translations[currentLang]; 
    
    return `
        <div class="col-lg-2 col-md-4 col-6 mb-4">
            <div class="product-card shadow-sm h-100">
                <div class="img-container" onclick="openProductPage(${p.id})" style="cursor:pointer">
                    <img src="${p.img}" alt="${p.name[currentLang]}">
                </div>
                <div class="card-body p-2 d-flex flex-column">
                    <h6 class="card-title text-dark fw-bold" onclick="openProductPage(${p.id})" style="cursor:pointer; font-size: 0.85rem;">
                        ${p.name[currentLang]}
                    </h6>
                    <div class="mt-auto">
                        <div class="text-success fw-bold">${p.price.toLocaleString()} ֏</div>
                        <button class="add-btn mt-2 py-2 w-100" onclick="addToCart(${p.id}, 'medicine')">
                             ${t.add}
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
}
// Ֆայլի սկզբում, բոլոր ֆունկցիաներից դուրս
function getAllProducts() {
    return [
        ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : []),
        ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : []),
        ...(typeof medicinesData !== 'undefined' ? medicinesData : [])
    ];
}


// --- ԿԱՏԵԳՈՐԻԱՆԵՐԻ ԵՎ ԱՊՐԱՆՔՆԵՐԻ ՑՈՒՑԱԴՐՈՒՄ ---
function loadCategory(categoryNameAm) {
    // 1. Էլեմենտների հավաքագրում
    const homeView = document.getElementById('home-view');
    const categoryView = document.getElementById('category-view');
    const bannerArea = document.getElementById('top-banner-area');
    const grid = document.getElementById('category-products-grid');
    const title = document.getElementById('category-title');

    // 2. ՍՏՈՒԳՈՒՄ. Եթե այս տարրերը չկան, նշանակում է մենք index.html-ում չենք
    if (!homeView || !categoryView || !grid) {
        // Պահում ենք կատեգորիան localStorage-ում, որ index.html-ը բացվելիս իմանա ինչ բեռնել
        localStorage.setItem('selectedCategory', categoryNameAm);
        window.location.href = 'index.html';
        return;
    }

    // 3. Տվյալների թարմացում (Գլխավոր էջում)
    // Պահում ենք հայերեն անունը dataset-ում, որ լեզուն փոխելիս կարողանանք նորից գտնել
    title.dataset.activeCat = categoryNameAm;
    
    // Գտնում ենք կատեգորիայի օբյեկտը թարգմանության համար
    const catObj = (typeof categories !== 'undefined') ? categories.find(c => c.am === categoryNameAm) : null;
    title.innerText = catObj ? (catObj[currentLang] || catObj['am']) : categoryNameAm;

    // 4. Ապրանքների ֆիլտրում
    // Ստուգում ենք և՛ medicineDatabase-ը, և՛ cosmeticsDatabase-ը (եթե կա)
    const medDB = (typeof medicineDatabase !== 'undefined') ? medicineDatabase : [];
    const cosDB = (typeof cosmeticsDatabase !== 'undefined') ? cosmeticsDatabase : [];
    const allProducts = [...medDB, ...cosDB];

    const products = allProducts.filter(p => p.category === categoryNameAm);
    
    // 5. Ցուցադրում գրիդում
    if (products.length === 0) {
        const emptyMsg = (typeof translations !== 'undefined' && translations[currentLang]) 
                         ? (translations[currentLang].empty || "Ապրանքներ չկան") 
                         : "Ապրանքներ չկան";
        grid.innerHTML = `<div class="col-12 text-center p-5 text-muted">${emptyMsg}</div>`;
    } else {
        // Օգտագործում ենք createProductCard ֆունկցիան
        grid.innerHTML = products.map(p => {
            if (typeof createProductCard === "function") {
                return createProductCard(p);
            }
            return `<div class="col-6 col-md-4 mb-3 p-2 border">${p.name[currentLang]}</div>`;
        }).join('');
    }

    // 6. Էկրանների փոփոխություն (UI)
    homeView.style.display = 'none';
    if (bannerArea) bannerArea.style.display = 'none';
    categoryView.style.display = 'block';
    
    // Փակում ենք Sidebar-ը
    const sidebar = document.getElementById('categorySidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (sidebar) sidebar.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    
    // Էջը բարձրացնում ենք վերև
    window.scrollTo(0, 0);
}
function toggleSidebar() {
    const sidebar = document.getElementById('categorySidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        
        // Եթե բացվում է, թարմացնում ենք ցուցակը
        if (sidebar.classList.contains('active')) {
            renderSidebar();
        }
    }
}
function showHome() {
    document.getElementById('home-view').style.display = 'block';
    document.getElementById('top-banner-area').style.display = 'block';
    document.getElementById('category-view').style.display = 'none';
    document.getElementById('category-title').dataset.activeCat = "";
}

// --- ՍԼԱՅԴԵՐԻ ՖՈՒՆԿՑԻԱՆԵՐ ---
let currentSlide = 0;
let slideInterval; 
function changeSlide(direction) {
    const slides = document.querySelectorAll('.my-slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    currentSlide = (currentSlide + direction + slides.length) % slides.length;

    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    // Ամեն անգամ սլայդը փոխելիս թարմացնում ենք timer-ը
    resetAutoSlider();
}

function jumpToSlide(index) {
    const slides = document.querySelectorAll('.my-slide');
    const dots = document.querySelectorAll('.dot');
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    
    // Եթե մարդը սեղմեց կլորակի վրա, timer-ը զրոյացնում ենք
    resetAutoSlider();
}

function startAutoSlider() {
    slideInterval = setInterval(() => changeSlide(1), 6000);
}
function resetAutoSlider() {
    clearInterval(slideInterval); // Կանգնեցնում ենք հին timer-ը
    startAutoSlider();           // Սկսում ենք նոր 6 վայրկյան
}

// --- ԶԱՄԲՅՈՒՂԻ ՏՐԱՄԱԲԱՆՈՒԹՅՈՒՆ ---


// Կանչում ենք ֆունկցիան ամեն անգամ, երբ էջը բեռնվում է
document.addEventListener('DOMContentLoaded', updateCartCount);
// Ֆունկցիա՝ գլխավոր էջում 6 ապրանք ցուցադրելու համար

function renderHomeSections() {
    // Սահմանում ենք, թե որ բաժինը որ բազայից պետք է սնվի
    const sections = [
        { 
            gridId: 'cosmetics-preview-grid', 
            catName: "Կոսմետիկա", 
            db: typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : medicineDatabase 
        },
        { 
            gridId: 'mother-preview-grid', 
            catName: "Մայր և երեխա", 
            db: typeof medicineDatabase !== 'undefined' ? medicineDatabase : [] 
        }
    ];

    sections.forEach(sec => {
        const grid = document.getElementById(sec.gridId);
        if (grid) {
            // Վերցնում ենք ապրանքները ճիշտ բազայից
            const products = sec.db.filter(p => p.category === sec.catName).slice(0, 6);
            
            grid.innerHTML = products.map(p => {
                // Որոշում ենք dbName-ը հենց այստեղ
                let dbName = 'medicine';
                if (typeof cosmeticsDatabase !== 'undefined' && cosmeticsDatabase.includes(p)) dbName = 'cosmetics';
                
                // Ստեղծում ենք քարտը և համոզվում, որ addToCart-ը ստանում է ճիշտ dbName
                let cardHtml = createProductCard(p);
                return cardHtml.replace(`addToCart(${p.id})`, `addToCart(${p.id}, '${dbName}')`);
            }).join('');
        }
    });
}
function viewAllCategory(categoryEn) {
    // Քանի որ loadCategory-ն սպասում է հայերեն անունը
    let categoryAm = "";
    if(categoryEn === 'Cosmetics') categoryAm = "Կոսմետիկա";
    if(categoryEn === 'Mother and Child') categoryAm = "Մայր և երեխա";
    
    loadCategory(categoryAm);
    window.scrollTo(0, 0);
}


document.getElementById('search-input').addEventListener('input', function(e) {
    const query = e.target.value.toLowerCase().trim();
    const dropdown = document.getElementById('searchResultsDropdown');
    
    if (query.length < 2) {
        dropdown.style.display = 'none';
        return;
    }

    // Փնտրում ենք տվյալների բազայում
    const results = medicineDatabase.filter(p => 
        p.name.am.toLowerCase().includes(query) || 
        p.name.en.toLowerCase().includes(query) || 
        p.name.ru.toLowerCase().includes(query)
    ).slice(0, 10); // Սահմանափակում ենք 10 արդյունքով

    if (results.length > 0) {
       dropdown.innerHTML = results.map(p => `
    <div class="search-item d-flex align-items-center p-2 border-bottom justify-content-between" onclick="selectProduct(${p.id})">
        <div class="flex-grow-1 pe-2">
            <div class="fw-bold" style="font-size: 0.9rem; color: #333;">${p.name[currentLang]}</div>
            <div class="text-success fw-bold small">${p.price} ֏</div>
        </div>
        <div class="search-img-container shadow-sm border rounded p-1" style="background: white;">
            <img src="${p.img}" width="45" height="45" style="object-fit: contain;">
        </div>
    </div>
`).join('');
        dropdown.style.display = 'block';
    } else {
        dropdown.innerHTML = `<div class="p-3 text-muted">Արդյունք չկա</div>`;
        dropdown.style.display = 'block';
    }
});

// Ֆունկցիա՝ երբ սեղմում են որոնված ապրանքի վրա
function selectProduct(id) {
    const product = medicineDatabase.find(p => p.id === id);
    if (product) {
        // Այստեղ կարող ես կամ բացել ապրանքի էջը, կամ ցույց տալ կատեգորիան
        loadCategory(product.category);
        document.getElementById('searchResultsDropdown').style.display = 'none';
        document.getElementById('search-input').value = '';
        openProductPage(id); // Սա կփոխարինի հին կոդը
    }
}
// Ֆունկցիա՝ ապրանքի էջը բացելու համար
function openProductPage(productId) {
    // Փնտրում ենք միայն մեր հիմնական բազայում
    const product = medicineDatabase.find(p => p.id == productId);
    
    if (!product) {
        console.error("Ապրանքը չգտնվեց:", productId);
        return;
    }

    // Թաքցնում ենք մյուս բաժինները
    const views = ['home-view', 'category-view', 'top-banner-area', 'searchResultsDropdown'];
    views.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    
    const view = document.getElementById('product-details-view');
    if (view) {
        view.style.display = 'block';
        
        // Լրացնում ենք տվյալները
        document.getElementById('detail-img').src = product.img;
        document.getElementById('detail-name').innerText = product.name[currentLang];
        document.getElementById('detail-price').innerText = product.price.toLocaleString() + " ֏";
        
        const addBtn = document.getElementById('detail-add-cart');
        if (addBtn) {
            // Քանի որ բոլորը նույն բազայում են, կարող ես պարզապես փոխանցել id-ն
            addBtn.onclick = () => addToCart(product.id, 'medicine');
        }
    }
    
    window.scrollTo(0, 0);
}
// Հետ գնալու ֆունկցիա
function closeProductView() {
    // Թաքցնում ենք մանրամասները
    document.getElementById('product-details-view').style.display = 'none';

    const activeCat = document.getElementById('category-title').dataset.activeCat;

    if (activeCat && activeCat !== "") {
        // Եթե կատեգորիան ակտիվ էր, վերադառնում ենք կատեգորիա
        document.getElementById('category-view').style.display = 'block';
    } else {
        // Եթե գլխավոր էջից էր, կանչում ենք քո showHome ֆունկցիան
        showHome(); 
    }

    window.scrollTo(0, 0);
}
//  * @param {number|string} productId - Ապրանքի ID-ն
//  * @param {string} dbName - Բազայի անունը (ըստ ցանկության)

/**
 * Ցույց է տալիս Bootstrap Toast ծանուցումը
 */

let selectedPharmacyInfo = null; // Սա կպահի ընտրված հասցեն
// Ապրանքը հեռացնել զամբյուղից

// Ամբողջությամբ դատարկել զամբյուղը

function changeQuantity(productId, dbName, delta) {
    const item = cart.find(p => p.id == productId && p.dbName === dbName);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(p => !(p.id == productId && p.dbName === dbName));
        }
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// Առանձին ֆունկցիա Toast-ը միացնելու համար
 function showToast(message) {
    const toastElem = document.getElementById('toast-message'); // Ստուգիր այս ID-ն քո HTML-ում
    if (toastElem) {
        toastElem.innerText = message;
    }
    
    const toastContainer = document.getElementById('cartToast'); // Ծանուցման բլոկի ID-ն
    if (toastContainer) {
        const toast = bootstrap.Toast.getOrCreateInstance(toastContainer);
        toast.show();
    }
}
function updateCartUI() {
    const cart = JSON.parse(localStorage.getItem('cart')) || []; 
    // Ստանում ենք ընթացիկ լեզուն
    const currentLang = localStorage.getItem('lang') || 'am';
    const t = translations[currentLang] || translations['hy'];
    
    const container = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('cart-total-price');
    const countElement = document.getElementById('cart-count');

    if (!container) return;
    container.innerHTML = '';
    
    let total = 0;
    let totalItems = 0;

    cart.forEach((item) => {
        total += item.price * item.quantity;
        totalItems += item.quantity;

        // --- ԱՆՎԱՆ ԹԱՐԳՄԱՆՈՒԹՅԱՆ ՀԱՏՎԱԾ ---
        let displayName = "";
        if (typeof item.name === 'object') {
            // Եթե name-ը օբյեկտ է {am: "...", en: "..."}
            displayName = item.name[currentLang] || item.name.hy || item.name.am;
        } else {
            // Եթե name-ը պարզապես տեքստ է
            displayName = item.name;
        }

        // Եթե ունես tags համակարգ, այն նույնպես կարող ես ներառել
        if (item.tags) {
            let langIdx = (currentLang === 'ru') ? 1 : (currentLang === 'en' ? 2 : 0);
            if (item.tags[langIdx]) {
                displayName = item.tags[langIdx];
            }
        }

        container.innerHTML += `
        <div class="cart-item d-flex align-items-center py-3 border-bottom" data-id="${item.id}">
            <img src="${item.img || 'assets/pill-icon.png'}" 
                 style="width: 60px; height: 60px; object-fit: contain;" 
                 class="me-3">

            <div class="flex-grow-0"> 
                <h6 class="mb-0 fw-bold" style="font-size: 0.9rem; color: #000;">${displayName}</h6>
                <div style="font-size: 0.90rem; color: #198754; margin-top: 2px; font-weight: 700;">${item.price.toLocaleString()} ֏</div>
            </div>

            <div class="d-flex align-items-center gap-1 ms-auto">
                <button class="btn d-flex align-items-center justify-content-center" 
                        style="width: 25px; height: 25px; border-radius: 50%; border: 1px solid #e0e0e0; background: rgba(219, 218, 218, 0.2); padding: 0;"
                        onclick="changeQty(${item.id}, -1)">
                    <i class="bi bi-dash" style="color: #333; font-size: 0.8rem;"></i>
                </button>

                <span class="item-qty fw-bold" style="min-width: 20px; text-align: center; font-size: 0.95rem; color: #000;">${item.quantity}</span>

                <button class="btn d-flex align-items-center justify-content-center" 
                        style="width: 25px; height: 25px; border-radius: 50%; border: 1px solid #e0e0e0; background: rgba(219, 218, 218, 0.2); padding: 0;"
                        onclick="changeQty(${item.id}, 1)">
                    <i class="bi bi-plus" style="color: #333; font-size: 0.8rem;"></i>
                </button>
            </div>

            <button class="delete-btn ms-3 p-0" onclick="removeFromCart(${item.id})">
                <i class="bi bi-trash3"></i>
            </button>
        </div>`;
    });

    if (cart.length === 0) {
        // Օգտագործում ենք translations-ից դատարկ զամբյուղի տեքստը
        const emptyMsg = t.emptyCart || "Զամբյուղը դատարկ է";
        container.innerHTML = `<div class="text-center py-5 text-muted">${emptyMsg}</div>`;
    }

    if (countElement) countElement.innerText = totalItems;
    if (totalElement) totalElement.innerText = total.toLocaleString() + " ֏";
}
function updateQuantity(event, action) {
    event.preventDefault(); // Սա կկանխի էջի վերաբեռնումը
    // քանակի փոփոխության տրամաբանությունը
}
function removeFromCart(productId) {
    // 1. Վերցնում ենք թարմ զամբյուղը
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // 2. Զտում ենք (ջնջում ենք այն ապրանքը, որի ID-ն համընկնում է)
    // Օգտագործում ենք != որպեսզի թե՛ թիվը, թե՛ տեքստային ID-ն ճիշտ համեմատվեն
    cart = cart.filter(item => item.id != productId);

    // 3. Պահպանում ենք նոր զամբյուղը
    localStorage.setItem('cart', JSON.stringify(cart));

    // 4. Թարմացնում ենք էկրանի տեսքը և վերևի թիվը
    if (typeof updateCartUI === 'function') updateCartUI();
    if (typeof updateCartCount === 'function') updateCartCount();
}
// Միացնում ենք նաև նավբարի զամբյուղի սեղմելը
document.getElementById('cart-icon-container').onclick = () => {
    updateCartUI();
    const cartPanel = new bootstrap.Offcanvas(document.getElementById('cartOffcanvas'));
    cartPanel.show();
};
// Ֆունկցիա՝ ամբողջ զամբյուղը մաքրելու համար
function clearCart() {
    // Ստուգում ենք՝ արդյոք զամբյուղում ապրանք կա, նոր հարցնում
    if (cart.length > 0) {
        if (confirm("Ցանկանո՞ւմ եք հեռացնել բոլոր ապրանքները զամբյուղից:")) {
            cart = []; // Դատարկում ենք զանգվածը
            localStorage.setItem('cart', JSON.stringify(cart)); // Պահպանում ենք դատարկ վիճակը
            updateCartUI(); // Թարմացնում ենք զամբյուղի տեսքը և թիվը (badge)
        }
    }
}
function goToCompare() {
    const searchTerm = document.getElementById('search-input').value;
    localStorage.setItem('compareSearch', searchTerm); // Պահում ենք բառը
    window.location.href = 'compare.html'; // Տեղափոխվում ենք
}
function searchToCompare() {
    const input = document.getElementById('search-input') || document.getElementById('compare');
    if (input && input.value.trim() !== "") {
        localStorage.setItem('lastSearchQuery', input.value.trim());
        window.location.href = 'compare.html';
    }
}
  function updateLanguageUI() {
    const t = translations[currentLang];
    if (!t) return;

    // 1. Ավտոմատ թարգմանություն բոլոր ID-ների համար, որոնք կան translations-ի մեջ
    Object.keys(t).forEach(key => {
        const el = document.getElementById(key); // Փնտրում ենք տարրը ըստ բանալու (օրինակ՝ "link-about")
        
        if (el) {
            // Ստուգում ենք՝ արդյոք տարրը input է (օրինակ՝ որոնման դաշտը կամ footer-ի email-ը)
            if (el.tagName === 'INPUT') {
                el.placeholder = t[key];
            } else {
                // Եթե տարրի ներսում կա icon (<i>), պահպանում ենք այն
                const icon = el.querySelector('i');
                if (icon) {
                    el.innerHTML = ''; // մաքրում ենք
                    el.appendChild(icon); // հետ ենք դնում icon-ը
                    el.innerHTML += ' ' + t[key]; // ավելացնում ենք տեքստը
                } else {
                    // Եթե icon չկա, պարզապես փոխում ենք տեքստը (innerHTML-ով, որ սլայդերի <br>-ները աշխատեն)
                    el.innerHTML = t[key];
                }
            }
        }
    });

    // 2. Յուրահատուկ դեպքեր (եթե ID-ն և translations-ի բանալին տարբեր են)
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    const sidebarTitle = document.getElementById('sidebar-title-text');
    if (sidebarTitle) sidebarTitle.innerText = t.categoriesBtn;

    // 3. Դրոշի թարմացում
    const flagImg = document.getElementById('current-flag');
    if (flagImg && typeof getFlagByLang === "function") {
        flagImg.src = getFlagByLang(currentLang);
    }
}
function checkout() {
    window.location.href = 'checkout.html';
}

const userLocation = { lat: 40.1811, lng: 44.5136 };

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
}

function runComparison(query) {
    const resultsContainer = document.getElementById('results-list');
    if (!resultsContainer) return;

    query = query.toLowerCase().trim();
    if (query.length < 2) return;

    // Ֆիլտրում ենք՝ ստուգելով անվան առկայությունը
    let filtered = medicinesData.filter(m => 
        (m.name.hy && m.name.hy.toLowerCase().includes(query)) || 
        (m.tags && m.tags.some(t => t.toLowerCase().includes(query)))
    );

    if (filtered.length === 0) {
        resultsContainer.innerHTML = '<div class="p-5 text-center text-muted">Դեղը չի գտնվել:</div>';
        return;
    }

    // Հեռավորության հաշվարկ
    filtered = filtered.map(m => {
        if (typeof userLocation !== 'undefined' && userLocation.lat) {
            const dist = calculateDistance(userLocation.lat, userLocation.lng, m.lat, m.lng);
            return { ...m, distance: parseFloat(dist) };
        }
        return { ...m, distance: 0 };
    });

    // Տեսակավորում ըստ գնի
    filtered.sort((a, b) => a.price - b.price);

    // HTML-ի գեներացում
    resultsContainer.innerHTML = filtered.map(item => `
        <div class="compare-card d-flex justify-content-between align-items-center p-3 mb-3 border rounded shadow-sm">
            <div class="d-flex flex-column text-start">
                <h5 class="mb-1" style="color: #2a7d51; font-weight: bold;">${getValueByLang(item.pharmacy)}</h5>
                <p class="mb-0 text-muted small">
                    <i class="bi bi-geo-alt"></i> ${getValueByLang(item.address)}
                </p>
                <div class="mt-2">
                    <span class="badge bg-light text-dark border">${getValueByLang(item.name)}</span> 
                </div>
            </div>
            
            <div class="text-end">
                <div class="fw-bold fs-4 text-success">${item.price.toLocaleString()} ֏</div>
                <div class="d-flex gap-2 mt-2">
                    <button class="btn btn-outline-primary btn-sm rounded-circle" onclick="addToCart(${item.id}, 'search')">
                        <i class="bi bi-cart-plus"></i>
                    </button>
<button class="btn btn-success btn-sm w-100 mt-2" onclick="addToCart(${item.id}, 'compare')">
    <i class="bi bi-cart-plus"></i> Ավելացնել
</button>
                </div>
            </div>
        </div>
    `).join('');

}function searchMedicine() {
    const searchInput = document.getElementById('compare');
    if (!searchInput) return;

    const query = searchInput.value.toLowerCase().trim();
    const resultsContainer = document.getElementById('results-list');
    const t = translations[currentLang] || translations['am'];

    if (!query) {
        resultsContainer.innerHTML = `<p class="text-center mt-5 text-muted">${t.searchPlaceholder || 'Մուտքագրեք անունը'}</p>`;
        return;
    }

    const filtered = medicinesData.filter(item => {
        const nameAm = (item.name.am || "").toLowerCase();
        const nameEn = (item.name.en || "").toLowerCase();
        const tags = item.tags ? item.tags.join(" ").toLowerCase() : "";
        return nameAm.includes(query) || nameEn.includes(query) || tags.includes(query);
    });

    if (filtered.length === 0) {
        resultsContainer.innerHTML = `<div class="text-center mt-5"><h5>${t.empty || 'Ոչինչ չգտնվեց'}</h5></div>`;
        return;
    }

    filtered.sort((a, b) => a.price - b.price);
    const minPrice = filtered[0].price;
    const grouped = {};

    filtered.forEach(item => {
        const pharmKey = getValueByLang(item.pharmacy);
        const key = `${pharmKey}-${item.price}`; 
        if (!grouped[key]) {
            grouped[key] = { ...item, branches: [] };
        }
        grouped[key].branches.push({ 
            address: item.address, 
            lat: item.lat, 
            lng: item.lng 
        });
    });

    const groupedArray = Object.values(grouped);
    lastSearchResults = groupedArray; 
    
    let htmlContent = "";
    let bestOptionShown = false; 

    groupedArray.forEach((group, index) => {
    const isBestPrice = group.price === minPrice;
    const pharmacyName = getValueByLang(group.pharmacy);
    const medicineDisplayName = getValueByLang(group.name);
        // ՄԵԾԱՑՎԱԾ ՎԵՐՆԱԳՐԵՐ
       if (isBestPrice && !bestOptionShown) {
    htmlContent += `<div class="text-success fw-bold mb-3 mt-5 fs-5">
                        <i class="bi bi-stars me-2"></i>${t.bestOptions}
                    </div>`;
    bestOptionShown = true;
} else if (!isBestPrice && (index === 0 || (index > 0 && groupedArray[index-1].price === minPrice))) {
    htmlContent += `<div class="text-success fw-bold mb-3 mt-5 fs-5">${t.otherOptions}</div>`;
}

       htmlContent += `
        <div id="product-${group.id}" class="compare-card shadow-sm border rounded-4 p-3 mb-3 bg-white ${isBestPrice ? 'border-success shadow' : ''}" 
         onclick="showProductDetails(${group.id})" style="cursor: pointer;">
        <div class="d-flex justify-content-between align-items-center">
                <div style="flex: 1;">
                    <h5 class="mb-0 fw-bold" style="color: #1b5e20;">${pharmacyName}</h5>   
                    <div class="mt-2">
                        <span class="medicine-name-tag text-muted small">${medicineDisplayName}</span>
                    </div>
                </div>
                <div class="text-end">
                    <div class="fw-bold fs-3 text-success mb-2">${group.price.toLocaleString()} ֏</div>
<div class="d-flex gap-2 justify-content-end flex-wrap mt-2">
    <button class="btn btn-outline-success btn-sm rounded-pill" 
            data-bs-toggle="collapse" 
            data-bs-target="#collapseAddr${index}">
        ${t.addresses || 'Հասցեներ'}
    </button>
    
    <button class="btn btn-success btn-sm rounded-pill px-3" 
            onclick="viewAllOnMap(${index})">
        <i class="bi bi-geo-fill"></i> ${t.viewAll}
    </button>

    <button class="btn btn-outline-primary btn-sm rounded-circle d-flex align-items-center justify-content-center" 
            style="width: 32px; height: 32px;" 
            onclick="addToCart(${group.id}, 'search')"> 
        <i class="bi bi-cart-plus"></i>
    </button>
</div>
                    </div>
                </div>
                <div class="collapse" id="collapseAddr${index}">
                    <div class="list-group list-group-flush mt-3">
                     ${group.branches.map(branch => {
    const cleanAddr = getValueByLang(branch.address);
    const phName = pharmacyName.replace(/'/g, "\\'");
    const addrText = cleanAddr.replace(/'/g, "\\'");
    
    return `
    <button class="list-group-item list-group-item-action d-flex justify-content-between py-2 border-0 bg-transparent address-item"
        onclick="handleAddressSelection(this, '${phName}', '${addrText}', ${group.price}, ${group.id}, ${branch.lat}, ${branch.lng}, '${group.img || group.image || ''}')">
        <span class="small"><i class="bi bi-geo-alt-fill me-2 text-success"></i>${cleanAddr}</span>
    </button>`;
}).join('')}
                    </div>
                </div>
            </div>`;
    });
    resultsContainer.innerHTML = htmlContent;
    setTimeout(() => {
    // Փորձում ենք գտնել այն դեղը, որը օգտատերը սեղմել էր dropdown-ից
    const lastSearchId = localStorage.getItem('selectedProductId'); 
    if (lastSearchId) {
        const element = document.getElementById(`product-${lastSearchId}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            element.style.boxShadow = "0 0 20px rgba(25, 135, 84, 0.7)"; // Լուսավորում ենք
            localStorage.removeItem('selectedProductId'); // Մաքրում ենք, որ ամեն անգամ չթռնի
        }
    }
}, 300);
    // searchMedicine ֆունկցիայի ներսում, արդյունքները ստանալուց հետո ավելացրու սա.
localStorage.setItem('lastSearchQuery', query); // Պահում ենք որոնման բառը
localStorage.setItem('lastSearchResults', JSON.stringify(groupedArray)); // Պահում ենք հենց տվյալները
}
function showOnMap(lat, lng, name) {
    // Ստուգում ենք՝ արդյոք քարտեզը ստեղծված է
    if (!map) {
        console.error("Քարտեզը դեռ ստեղծված չէ:");
        // Փորձենք վերաթարմացնել կամ ստեղծել այն, եթե հնարավոր է
        initMap(); 
        if (!map) return; // Եթե էլի չհաջողվեց, դադարեցնում ենք
    }

    // Մաքրում ենք հին մարկերները, եթե դրա կարիքը կա
    // map.eachLayer((layer) => { if (layer instanceof L.Marker) map.removeLayer(layer); });

    // Ավելացնում ենք նոր մարկերը
    L.marker([lat, lng]).addTo(map)
        .bindPopup(name)
        .openPopup();

    map.setView([lat, lng], 15);
}
// Գտիր այն հատվածը, որտեղ dropdown-ի տարրերն են ստեղծվում և համոզվիր, որ այն այսպիսին է.
// Ստուգիր այս ֆունկցիան քո script.js-ում
function viewAllOnMap(groupIndex) {
    const group = lastSearchResults[groupIndex];
    if (!group || !group.branches || group.branches.length === 0) return;

    // Եթե ուզում ես մաքրել հին մարկերները նորը ցույց տալուց առաջ
    // map.eachLayer((layer) => { if (layer instanceof L.Marker) map.removeLayer(layer); });

    const bounds = [];
    const pharmacyName = getValueByLang(group.pharmacy);

    group.branches.forEach(branch => {
        const addr = getValueByLang(branch.address);
        
        const marker = L.marker([branch.lat, branch.lng]).addTo(map)
            .bindPopup(`<b>${pharmacyName}</b><br>${addr}`)
            .openPopup();
        
        bounds.push([branch.lat, branch.lng]);
    });

    if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [50, 50] });
    }

    // Ավտոմատ սքրոլ դեպի քարտեզ
    document.getElementById('map').scrollIntoView({ behavior: 'smooth' });
}
function selectAddress(element, groupId) {
    const container = document.getElementById(`address-list-${groupId}`);
    const items = container.querySelectorAll('.list-group-item');
    items.forEach(item => item.classList.remove('active-address'));
    element.classList.add('active-address');
}
function showAllBranchesOnMap(branches) {
    if (!map || !branches || branches.length === 0) return;

    // 1. Մաքրում ենք հին մարկերները (եթե ունես markerGroup)
    if (window.markerGroup) {
        markerGroup.clearLayers();
    } else {
        window.markerGroup = L.layerGroup().addTo(map);
    }

    const bounds = []; // Սա պետք է, որ քարտեզը ավտոմատ «մոտենա» բոլոր կետերին

    branches.forEach(branch => {
        const marker = L.marker([branch.lat, branch.lng])
            .bindPopup(`<b>${branch.address}</b>`)
            .addTo(markerGroup);
        
        bounds.push([branch.lat, branch.lng]);
    });

    // 2. Քարտեզը ավտոմատ կենտրոնացնում ենք այնպես, որ բոլոր կետերը երևան
    if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [50, 50] });
    }
}
function showGroupOnMap(index) {
    const group = lastSearchResults[index];
    if (!group || !map) return;

    // Մաքրում ենք հին մարկերները
    if (window.markerGroup) {
        markerGroup.clearLayers();
    } else {
        window.markerGroup = L.layerGroup().addTo(map);
    }

    const bounds = [];

    group.branches.forEach(branch => {
        if (branch.lat && branch.lng) {
            // Գտիր այս հատվածը showGroupOnMap-ի մեջ.
const marker = L.marker([branch.lat, branch.lng])
    .bindPopup(`<b>${getValueByLang(group.pharmacy)}</b><br>${getValueByLang(branch.address)}`)
    .addTo(markerGroup);
        }
    });

    // Քարտեզը մեծացնում/փոքրացնում ենք, որ բոլոր կետերը երևան
    if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [50, 50] });
    }
}
function cleanData(data) {
    if (!data) return "";
    // Եթե տվյալը արդեն օբյեկտ է (ճիշտ JSON)
    if (typeof data === 'object') {
        return data[currentLang] || data['hy'] || "";
    }
    // Եթե տվյալը տեքստ է, բայց ներսում ունի {} կամ ' (սխալ ձևաչափ)
    if (typeof data === 'string' && (data.includes('{') || data.includes("'"))) {
        try {
            let fixed = data.replace(/'/g, '"').replace(/«|»/g, '"').replace(/․/g, '.');
            let obj = JSON.parse(fixed);
            return obj[currentLang] || obj['hy'] || data;
        } catch (e) {
            // Եթե parse-ը ձախողվեց, ուղղակի հանում ենք ավելորդ նշանները
            return data.replace(/hy:|en:|ru:|'|\{|\}|"/g, '').trim();
        }
    }
    return data;
}
function getValueByLang(data) {
    if (!data) return "";
    if (typeof data === 'object' && !Array.isArray(data)) {
        return data[currentLang] || data['hy'] || data['am'] || data['en'] || data['ru'] || "";
    }
    return data;
}
let map; // Գլոբալ փոփոխական


function initMap() {
    const mapDiv = document.getElementById('map');
    if (mapDiv) {
        map = L.map('map').setView([40.1792, 44.4991], 13);
       L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '© CARTO'
}).addTo(map);
    }
}

// Համոզվիր, որ կանչում ես սա էջը բեռնվելիս
window.onload = function() {
    if (typeof initMap === "function") initMap();

    // Վերականգնում ենք որոնման տեքստը, բայց ԱՎՏՈՄԱՏ ՈՐՈՆՈՒՄ ՉԵՆՔ ԱՆՈՒՄ, 
    // որպեսզի էջը չկախի կամ չդատարկվի բեռնվելիս
    const savedQuery = localStorage.getItem('lastSearchQuery');
    const searchInput = document.getElementById('compare');
    
    if (savedQuery && searchInput) {
        searchInput.value = savedQuery;
        // Թողնում ենք, որ օգտատերը կամ սեղմի Enter, կամ ընտրի հուշումներից
    }
};
function buyNow(index) {
    addToCart(index); // Նախ ավելացնում ենք զամբյուղ
    window.location.href = 'checkout.html'; // Տեղափոխվում ենք վճարման էջ
}
// Սա այն ֆունկցիան է, որը ցույց է տալիս հուշումները Navbar-ի տակ
function displaySuggestions(results) {
    const suggestionsContainer = document.getElementById('searchResultsDropdown');
    if (!suggestionsContainer) return;

    if (results.length === 0) {
        suggestionsContainer.style.display = 'none';
        return;
    }

    suggestionsContainer.innerHTML = results.map(item => `
        <div class="dropdown-item d-flex align-items-center p-2" style="cursor: pointer;" onclick="selectSuggestion('${getValueByLang(item.name)}')">
            <img src="${item.image}" width="40" class="me-3">
            <div>
                <div class="fw-bold text-dark">${getValueByLang(item.name)}</div>
                <div class="small text-success">${item.price} ֏</div>
            </div>
        </div>
    `).join('');

    suggestionsContainer.style.display = 'block';
}
function handleLiveSearch(query) {
    const dropdown = document.getElementById('searchResultsDropdown');
    query = query.toLowerCase().trim();

    if (query.length < 2) {
        dropdown.style.display = 'none';
        return;
    }

    // ԱՅՍ ՏՈՂԸ ՊԱՐՏԱԴԻՐ Է (Ստեղծում ենք matches փոփոխականը)
    const matches = medicinesData.filter(m => 
        getValueByLang(m.name).toLowerCase().includes(query)
    ).slice(0, 10); 

    // Հիմա արդեն matches-ը գոյություն ունի և կարող ենք ստուգել
    if (matches.length > 0) {
        dropdown.innerHTML = matches.map(item => `
            <div class="dropdown-item d-flex align-items-center p-2 border-bottom" 
                 style="cursor: pointer;" 
                 onclick="selectSuggestion(${item.id})">
                <img src="${item.image}" width="40" class="me-3 rounded">
                <div>
                    <div class="fw-bold small text-dark">${getValueByLang(item.name)}</div>
                    <div class="text-success small">${item.price.toLocaleString()} ֏</div>
                </div>
            </div>
        `).join('');
        dropdown.style.display = 'block';
    } else {
        dropdown.style.display = 'none';
    }
}

// Սա կանչվում է, երբ սեղմում ենք հուշման վրա
// function selectSuggestion(name) {
//     const input = document.getElementById('search-input');
//     input.value = name;
//     document.getElementById('searchResultsDropdown').style.display = 'none';
//     handleNavbarSearch(); // Միանգամից կատարում ենք որոնումը
// }

// Հիմնական որոնման կոճակի ֆունկցիան
function handleNavbarSearch() {
    // Փորձում ենք վերցնել արժեքը կա՛մ գլխավոր input-ից, կա՛մ compare-ի input-ից
    const mainInput = document.getElementById('search-input');
    const compareInput = document.getElementById('compare');
    
    const query = mainInput ? mainInput.value : (compareInput ? compareInput.value : "");

    if (!query) return;

    if (compareInput) {
        // Եթե արդեն compare էջում ենք, ուղղակի որոնում ենք
        compareInput.value = query;
        searchMedicine();
    } else {
        // Եթե index-ում ենք, նոր միայն տեղափոխվում ենք
        localStorage.setItem('lastSearchQuery', query);
        window.location.href = 'compare.html';
    }
}
function selectSuggestion(id) {
    // 1. Գտնում ենք դեղը (ստուգիր որ բազայիդ անունը ճիշտ լինի՝ medicineDatabase կամ medicinesData)
   const product = medicineDatabase.find(p => p.id === id);
    if (!product) return;

    const selectedName = product.name[currentLang] || product.name.am;
    
    localStorage.setItem('lastSearchQuery', selectedName);
    localStorage.setItem('selectedProductId', id);

    const compareInput = document.getElementById('compare');
    
    if (compareInput) {
        // Եթե արդեն համեմատման էջում ենք
        compareInput.value = selectedName;
        document.getElementById('searchResultsDropdown').style.display = 'none';
        searchMedicine(); // Կանչում ենք որոնումը, որպեսզի քարտերը նկարվեն
    } else {
        // Եթե այլ էջում ենք (օրինակ index.html), տեղափոխվում ենք compare
        window.location.href = 'compare.html';
    }

}
function showProductDetails(id) {
    const item = medicinesData.find(p => p.id === id);
    if (item) {
        // Նախքան src-ն փոխելը, ստուգում ենք՝ արդյոք էլեմենտը կա
        const detailImg = document.getElementById('detail-img');
        const detailName = document.getElementById('detail-name');
        const detailPrice = document.getElementById('detail-price');

        if (detailImg) detailImg.src = item.image;
        if (detailName) detailName.innerText = (typeof item.name === 'object') ? item.name.hy : item.name;
        if (detailPrice) detailPrice.innerText = item.price + " ֏";

        // Մնացած կոդը...
        const searchArea = document.getElementById('search-area');
        if (searchArea) searchArea.style.display = 'none';
        
        const detailsView = document.getElementById('product-details-view');
        if (detailsView) detailsView.style.display = 'block';
    }
}

// 2. Զամբյուղի թիվը թարմացնելու ֆունկցիա
// 3. Դեղը զամբյուղ ավելացնել (ԸՍՏ ID-ի)

// 4. Զամբյուղի ցանկը էկրանին ցույց տալ (ՍԱ ԿՈՒՂՂԻ NaN-Ը)
function renderCart() {
    const totalElem = document.getElementById('cart-total-price');
    
    const container = document.getElementById('cart-items-container');
    if (!container) return;// Եթե էջում չկա զամբյուղի բլոկը, դադարեցնել

    container.innerHTML = '';
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const currentLang = localStorage.getItem('lang') || 'hy'; 
    let total = 0;

    // 1. Միավորում ենք բոլոր հնարավոր բազաները
    const db = [
        ...(typeof medicinesData !== 'undefined' ? medicinesData : []),
        ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : []),
        ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : [])
    ];

    // 2. Եթե զամբյուղը դատարկ է, ցույց տալ հաղորդագրություն
    if (cart.length === 0) {
        container.innerHTML = '<div class="text-center p-3 text-muted">Զամբյուղը դատարկ է</div>';
        if (totalElem) totalElem.innerText = "0 ֏";
        return;
    }

    cart.forEach((item, index) => {
        const price = Number(item.price) || 0;
        const qty = Number(item.quantity) || 1;
        total += price * qty;

        // --- ԱՆՎԱՆ ՈՐՈՇՈՒՄ ---
        let displayName = (typeof item.name === 'object') 
            ? (item.name[currentLang] || item.name.hy || item.name.am) 
            : item.name;

        container.innerHTML += `
            <div class="cart-item d-flex align-items-center mb-3 p-2 border-bottom">
                <img src="${item.img}" width="55" height="55" class="rounded object-fit-cover me-3" 
                    onerror="this.src='img/no-image.png'" alt="${displayName}">
                
                <div class="flex-grow-1">
                    <div class="fw-bold small" style="line-height: 1.2;">${displayName}</div> 
                    <div class="text-success small fw-bold">${price.toLocaleString()} ֏</div>
                </div>
                
                <div class="d-flex align-items-center gap-2">
                    <button class="btn btn-sm btn-light border px-2 py-0" onclick="changeQty(${item.id}, -1)">-</button>
                    <span class="fw-bold small">${qty}</span>
                    <button class="btn btn-sm btn-light border px-2 py-0" onclick="changeQty(${item.id}, 1)">+</button>
                    <button class="btn btn-sm text-danger ms-2" onclick="removeFromCart(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>`;
    });

    const totalElement = document.getElementById('cart-total-price');
    if (totalElement) totalElement.innerText = total.toLocaleString() + " ֏";
}
function changeQty(id, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => Number(i.id) === Number(id));

    if (item) {
        item.quantity = (Number(item.quantity) || 0) + change;

        if (item.quantity <= 0) {
    cart = cart.filter(i => Number(i.id) !== Number(id));
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart(); // Վերանկարում ենք զամբյուղը, եթե ապրանքը ջնջվեց
    return;
}

        // Պահպանում ենք localStorage-ում
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Եթե ունես այս ֆունկցիաները, կանչիր (օրինակ՝ վերևի փոքրիկ զամբյուղի թիվը թարմացնելու համար)
        if (typeof updateCartCount === "function") updateCartCount();

        // 1. Գտնում ենք էկրանին հենց այդ տողը (օգտագործելով data-id)
        const itemRow = document.querySelector(`.cart-item[data-id="${id}"]`);
        if (itemRow) {
            const qtyElement = itemRow.querySelector('.item-qty');
            if (qtyElement) {
                qtyElement.innerText = item.quantity; // Թարմացնում ենք միայն թիվը
            }
        }

        // 2. Թարմացնում ենք ընդհանուր գումարը ներքևում
        let total = 0;
        cart.forEach(i => total += i.price * i.quantity);
        const totalElement = document.getElementById('cart-total-price');
        if (totalElement) {
            totalElement.innerText = total.toLocaleString() + " ֏";
        }
        
        // Թարմացնում ենք նաև header-ի թիվը, եթե կա
        const countElement = document.getElementById('cart-count');
        if (countElement) {
            let totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
            countElement.innerText = totalItems;
        }
    }
}

// Օգնող ֆունկցիա (եթե չունես), որը պահում է զամբյուղը localStorage-ում
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// 6. Մաքրել ամբողջ զամբյուղը
function clearCart() {
    cart = [];
    localStorage.removeItem('cart');
    updateCartCount();
    if (typeof renderCart === 'function') renderCart();
}

// 6. Պահպանել localStorage-ում
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// 7. Էջը բեռնվելիս կանչվող ֆունկցիաներ
document.addEventListener('DOMContentLoaded', () => {
    updateLanguageUI();
    updateCartCount();
    if (typeof renderCart === 'function') renderCart();
});
// Ֆայլի սկզբում (եթե չկա)
// let markersGroup = L.layerGroup().addTo(map);
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = count;
}
// 8. Որոնման արդյունքների ցուցադրում քարտեզի և ցուցակի վրա
function displayResults(results) {
    const resultsList = document.getElementById('results-list');
    if (!resultsList) return;

    resultsList.innerHTML = '';
    
    // Քարտեզի մաքրում (ստուգում ենք՝ արդյոք markersGroup-ը կա)
    if (typeof markersGroup !== 'undefined') {
        markersGroup.clearLayers();
    }

    results.forEach(item => {
        // Անունը որոշելու տրամաբանությունը
        const nameHy = (typeof item.name === 'object') ? item.name.hy : item.name;

        // Ավելացնում ենք քարտեզի վրա
        if (item.lat && item.lng && typeof L !== 'undefined' && typeof markersGroup !== 'undefined') {
            const pharmacyName = (item.pharmacy && item.pharmacy.hy) ? item.pharmacy.hy : "Դեղատուն";
            L.marker([item.lat, item.lng])
                .addTo(markersGroup)
                .bindPopup(`<b>${nameHy}</b><br>${pharmacyName}`);
        }

        // Ստեղծում ենք HTML քարտը
        const card = document.createElement('div');
        card.className = 'medicine-card p-3 mb-3 border rounded shadow-sm bg-white';
        card.innerHTML = `
            <img src="${item.image}" alt="${nameHy}" style="width:100%; height:150px; object-fit:contain;">
            <h5 class="mt-2">${nameHy}</h5>
            <p class="text-success fw-bold">${item.price} ֏</p>
            <button onclick="addToCart(${item.id})" class="btn btn-success w-100">
                <i class="bi bi-cart-plus"></i> Ավելացնել
            </button>
        `;
        resultsList.appendChild(card);
    });
}

// 9. Էջը բեռնվելիս
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    if (typeof renderCart === 'function') renderCart();
});

function showNotification(productName) {
    const toastElement = document.getElementById('cart-toast'); // քո Toast-ի ID-ն
    const toastMessage = toastElement.querySelector('.toast-text'); // տեքստի հատվածը

    // Կախված լեզվից՝ ձևակերպում ենք նախադասությունը
    let message = "";
    if (currentLang === 'am') {
        message = `«${productName}»-ը հաջողությամբ ավելացվեց զամբյուղ`;
    } else if (currentLang === 'en') {
        message = `"${productName}" successfully added to cart`;
    } else {
        message = `«${productName}» успешно добавлен в корзину`;
    }

    toastMessage.innerText = message;
    
    // Ցուցադրելու տրամաբանությունը (օրինակ՝ fadeIn)
    toastElement.classList.add('show');
    
    setTimeout(() => {
        toastElement.classList.remove('show');
    }, 3000);
}// <--- Այս փակագիծը պետք է լինի ԱՌԱՆՑ // նշանի

function showCartToast(productName) {
    const toastElement = document.getElementById('cartToast');
    const toastMessage = document.getElementById('toast-message');
    
    if (toastElement && toastMessage) {
        let nameText = (typeof productName === 'object') ? (productName.hy || productName.en) : productName;
        toastMessage.innerText = `«${nameText}» ավելացվեց զամբյուղ:`;
        const toast = new bootstrap.Toast(toastElement, { delay: 2500 });
        toast.show();
    }
}
// Ֆունկցիա՝ դեղատունը ընտրելու համար
function selectPharmacy(element, prodName, address, price, id, phName) {
    // Մաքրում ենք նախորդ ընտրությունը
    document.querySelectorAll('.pharmacy-item').forEach(item => item.classList.remove('selected'));
    
    // Նշում ենք նոր ընտրվածը
    element.classList.add('selected');

    // Պահում ենք տվյալները
    selectedPharmacyInfo = {
        id: id,
        name: prodName,
        address: address,
        price: price,
        pharmacyName: phName
    };
    
    console.log("Ընտրված դեղատուն:", selectedPharmacyInfo);
}

// Ուղղված addToCart ֆունկցիան
// function addToCart(productId) {
//     let cart = JSON.parse(localStorage.getItem('cart')) || [];
//     let productToAdd = null;
//     const isComparePage = window.location.pathname.includes('compare.html');

//     if (isComparePage && selectedPharmacyInfo) {
//         productToAdd = {
//             id: productId,
//             name: selectedPharmacyInfo.name, // Սա արդեն տեքստ է
//             price: Number(selectedPharmacyInfo.price),
//             pharmacyName: selectedPharmacyInfo.pharmacyName,
//             address: selectedPharmacyInfo.address,
//             img: selectedPharmacyInfo.img || "assets/pill-icon.png",
//             quantity: 1
//         };
//     } else {
//         const allProducts = [
//             ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : []),
//             ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : []),
//             ...(typeof medicinesData !== 'undefined' ? medicinesData : [])
//         ];
//         const item = allProducts.find(p => p.id == productId);
//         if (!item) return;

//         // ԱՅՍՏԵՂ Է ՈՒՂՂՈՒՄԸ. քաղում ենք միայն տեքստը
//         let cleanName = (typeof item.name === 'object') ? (item.name.hy || item.name.am || item.name.en) : item.name;

//         productToAdd = {
//             id: item.id,
//             name: cleanName, 
//             price: Number(item.price),
//             pharmacyName: item.pharmacy?.hy || item.pharmacy || "Spot Pharmacy",
//             address: item.address?.hy || item.address || "Հասցեն նշված չէ",
//             img: item.img || item.image || "assets/pill-icon.png",
//             quantity: 1
//         };
//     }

//     const existingIndex = cart.findIndex(i => i.id == productToAdd.id && i.address === productToAdd.address);
//     if (existingIndex > -1) { cart[existingIndex].quantity += 1; } 
//     else { cart.push(productToAdd); }

//    localStorage.setItem('cart', JSON.stringify(cart));

// if (typeof updateCartCount === 'function') updateCartCount();
// if (typeof updateCartUI === 'function') updateCartUI();
// if (typeof renderCart === 'function') renderCart();
//     showCartToast(productToAdd.name);
// }
// let selectedPharmacyInfo = null; // Գլոբալ փոփոխական՝ ընտրվածը պահելու համար

// let selectedPharmacyInfo = null; 

function handleAddressSelection(element, phName, address, price, id, lat, lng, img) {
    // Սա կաշխատի միայն compare.html-ում, որովհետև միայն այնտեղ կա .address-item դասը
    document.querySelectorAll('.address-item').forEach(item => item.classList.remove('selected-address'));
    element.classList.add('selected-address');

    selectedPharmacyInfo = {
        id: id,
        name: lastSearchResults.find(p => p.id == id)?.name?.hy || "Ապրանք",
        pharmacyName: phName,
        address: address,
        price: price,
        img: img
    };

    if (typeof showOnMap === 'function') showOnMap(lat, lng, phName);
}function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let productToAdd = null;
    const isComparePage = window.location.pathname.includes('compare.html');

    // 1. Նախ հավաքում ենք բոլոր ապրանքները բազայից
    const allProducts = [
        ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : []),
        ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : []),
        ...(typeof medicinesData !== 'undefined' ? medicinesData : [])
    ];

    // 2. Գտնում ենք բնօրինակ ապրանքը, որպեսզի ունենանք name: {am, en, ru} օբյեկտը
    const item = allProducts.find(p => p.id == productId);

    if (isComparePage) {
        if (!selectedPharmacyInfo || selectedPharmacyInfo.id != productId) {
            alert("Խնդրում ենք նախ ընտրել հասցեն:");
            return;
        }
        productToAdd = {
            id: productId,
            // Եթե բազայում կա այս դեղը, վերցնում ենք օբյեկտը, եթե ոչ՝ selectedPharmacyInfo-ի անունը
            name: item ? item.name : selectedPharmacyInfo.name,
            price: Number(selectedPharmacyInfo.price),  
            pharmacyName: selectedPharmacyInfo.pharmacyName,
            address: selectedPharmacyInfo.address,
            img: selectedPharmacyInfo.img || "assets/pill-icon.png",
            quantity: 1
        };
    } else {
        if (!item) return;
        productToAdd = {
            id: item.id,
            name: item.name, // Պահում ենք որպես օբյեկտ
            price: Number(item.price),
            pharmacyName: item.pharmacy?.hy || item.pharmacy || "Spot Pharmacy",
            address: (translations[currentLang] && translations[currentLang].address) ? translations[currentLang].address : "ք. Երևան, Ամիրյան 4/6", 
            img: item.img || item.image || "assets/pill-icon.png",
            quantity: 1
        };
    }

    // --- Ավելացնում ենք զամբյուղում ---
    const existingIndex = cart.findIndex(i => i.id == productToAdd.id && i.address === productToAdd.address);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push(productToAdd);
    }
    localStorage.setItem('cart', JSON.stringify(cart));

    // --- TOAST-ի ՀԱՏՎԱԾԸ ---
    // Որոշում ենք ճիշտ անունը ցուցադրելու համար
    let displayName = (typeof productToAdd.name === 'object') 
        ? (productToAdd.name[currentLang] || productToAdd.name.hy) 
        : productToAdd.name;

    let successMessage = "";
    if (currentLang === 'am') successMessage = `«${displayName}»-ը ավելացվեց զամբյուղ`;
    else if (currentLang === 'en') successMessage = `"${displayName}" added to cart`;
    else if (currentLang === 'ru') successMessage = `«${displayName}» добавлен в корзину`;

    showToast(successMessage);

    // Թարմացնում ենք UI-ները
    if (typeof updateCartCount === 'function') updateCartCount();
    if (typeof updateCartUI === 'function') updateCartUI();
}
// 1. Բացել մանրամասները
function openDetails(productId) {
    const allProducts = [
        ...(typeof medicineDatabase !== 'undefined' ? medicineDatabase : []),
        ...(typeof cosmeticsDatabase !== 'undefined' ? cosmeticsDatabase : []),
        ...(typeof medicinesData !== 'undefined' ? medicinesData : [])
    ];

    const product = allProducts.find(p => p.id == productId);

    if (product) {
        // Լեզվի որոշում
        let langIdx = (currentLang === 'ru') ? 1 : (currentLang === 'en' ? 2 : 0);
        let displayName = (product.tags && product.tags[langIdx]) ? product.tags[langIdx] : product.name;

        // Լցնում ենք տվյալները
        document.getElementById('modal-name').innerText = displayName;
        document.getElementById('modal-price').innerText = product.price.toLocaleString() + " ֏";
        document.getElementById('modal-img').src = product.img || product.image || 'assets/pill-icon.png';
        document.getElementById('modal-desc').innerText = product.description || "Տեղեկատվությունը բացակայում է:";
        
        // Պահում ենք ID-ն կոճակի համար
        window.selectedProductId = productId;

        // Ցուցադրում ենք modal-ը
        document.getElementById('detailsModal').classList.add('active');
    }
}


// 2. Փակել մանրամասները
function closeDetails() {
    document.getElementById('detailsModal').classList.remove('active');
}

// 3. Ավելացնել զամբյուղ հենց modal-ից
function addToCartFromModal() {
    if (window.selectedProductId) {
        addToCart(window.selectedProductId);
        closeDetails();
    }
}
function showAddedToast(productName) {
    const nameElem = document.getElementById('toast-product-name');
    const msgElem = document.getElementById('toast-message');
    
    // 1. Դնում ենք ապրանքի անունը
    if (nameElem) nameElem.innerText = `«${productName}»`;

    // 2. Վերցնում ենք թարգմանությունը (քո արդեն ունեցած translations օբյեկտից)
    if (msgElem && translations[currentLang]) {
        msgElem.innerText = translations[currentLang].addedToCart || "ավելացվեց զամբյուղ:";
    }

    // 3. Միացնում ենք Bootstrap Toast-ը
    const toastEl = document.getElementById('cartToast');
    if (toastEl) {
        const toast = new bootstrap.Toast(toastEl);
        toast.show();
    }
}function updateContent() {
    const langData = translations[currentLang];
    if (!langData) return;

    // 1. Թարգմանում ենք բոլոր տարրերը, որոնք ունեն data-i18n ատրիբուտ
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (langData[key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = langData[key];
            } else {
                element.innerHTML = langData[key];
            }
        }
    });

    // 2. Թարգմանում ենք այն տարրերը, որոնց ID-ն կա translations-ի մեջ (քո HTML-ի համար)
    // Օրինակ՝ id="text-categories", id="text-compare" և այլն
    Object.keys(langData).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'INPUT') {
                element.placeholder = langData[key];
            } else {
                element.innerHTML = langData[key];
            }
        }
    });

    // 3. Փոխում ենք դրոշի նկարը կոճակի վրա
    const flagImg = document.getElementById('current-flag');
    if (flagImg) {
        if (currentLang === 'am') flagImg.src = "https://flagcdn.com/w40/am.png";
        else if (currentLang === 'en') flagImg.src = "https://flagcdn.com/w40/gb.png";
        else if (currentLang === 'ru') flagImg.src = "https://flagcdn.com/w40/ru.png";
    }
}

function renderCategories() {
    const sidebarList = document.getElementById('sidebar-list');
    if (!sidebarList) return;

    sidebarList.innerHTML = ''; 
    categories.forEach(cat => {
        const langName = cat[currentLang] || cat.am; // Վերցնում է անունը ըստ լեզվի
        const item = document.createElement('div');
        item.className = 'category-item p-3 border-bottom';
        item.style.cursor = 'pointer';
        item.innerHTML = `<i class="bi bi-chevron-right me-2 text-success"></i> ${langName}`;
        item.onclick = () => viewAllCategory(cat.am);
        sidebarList.appendChild(item);
    });
}
function showProductDetails(product) {
    // 1. Վերցնում ենք ընթացիկ լեզուն
    const lang = localStorage.getItem('lang') || 'am';

    // 2. Լցնում ենք նկարը, անունը և գինը
    document.getElementById('detail-img').src = product.img;
    document.getElementById('detail-name').innerText = product.name[lang];
    document.getElementById('detail-price').innerText = product.price.toLocaleString() + " ֏";

    // 3. Լցնում ենք մանրամասն տեղեկությունները
    // Օգտագործում ենք || "---", որ եթե տվյալը չկա, դատարկ չմնա
    document.getElementById('detail-category').innerText = product.category[lang] || "---";
    document.getElementById('detail-country').innerText = product.country[lang] || "---";
    document.getElementById('detail-manufacturer').innerText = product.manufacturer[lang] || "---";
    document.getElementById('detail-ingredients').innerText = product.ingredients[lang] || "---";

    // 4. Փոխում ենք էկրանների տեսանելիությունը
    document.getElementById('home-view').style.display = 'none';
    document.getElementById('category-view').style.display = 'none';
    document.getElementById('product-details-view').style.display = 'block';

    // 5. Թարմացնում ենք ստատիկ տեքստերը (օրինակ՝ "Կատեգորիա" բառը)
    applyTranslations();
}


// // Սա փոխարինիր քո 2477 տողի շուրջ եղած կոդի հետ
function safeSetLanguage(btnId, langCode) {
    const btn = document.getElementById(btnId);
    if (btn) {
        btn.onclick = () => setLanguage(langCode);
    }
}

// Կանչում ենք միայն այն դեպքում, եթե կոճակը կա
safeSetLanguage('lang-hy', 'am'); // Եթե ID-ն lang-hy է, բայց լեզուն am
safeSetLanguage('lang-am', 'am');
safeSetLanguage('lang-ru', 'ru');
safeSetLanguage('lang-en', 'en');
// Սա թույլ չի տա կոդին կոտրվել, եթե կոճակը դեռ չկա էջում
const langButtons = {
    'lang-am': 'am',
    'lang-ru': 'ru',
    'lang-en': 'en'
};

for (let id in langButtons) {
    const btn = document.getElementById(id);
    if (btn) {
        btn.onclick = () => setLanguage(langButtons[id]);
    }
}

