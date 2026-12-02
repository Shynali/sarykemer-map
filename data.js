// Сарыкемердегі ағылшынша маңдайшалар.
// Координатаны түзету: 2GIS-те орынды басыңыз, координатасын көшіріп, lat және lng-ге қойыңыз.
// Немесе сайтта картаны басыңыз: басқан жердің координатасы төменгі сол жақта шығады.
// k: 1–8 ғылыми жоба нысаны, 0 басқа орын. lat: null болса, картада көрсетілмейді.
window.PLACES = [
  { k: 1, name: "Global Coffee", cat: "Кофехана", addr: "Байзақ батыр, 115 (Аққудың алдында)", mean: "global — әлемдік, coffee — кофе → «Әлемдік кофе»", sells: "Кофе, тәттілер", lat: 42.99790, lng: 71.50890 },
  { k: 2, name: "Arnur Credit", cat: "Қаржы", addr: "Байзақ батыр, 110а", mean: "Арнұр — есім, credit — несие → «Арнұр несиесі»", sells: "Несие (микроқаржы ұйымы)", lat: 42.99712, lng: 71.50815 },
  { k: 3, name: "Zhanna shop", cat: "Киім", addr: "К. Орынқұлов, 44а", mean: "Жанна — есім, shop — дүкен → «Жанна дүкені»", sells: "Киім", lat: 43.01540, lng: 71.51420 },
  { k: 4, name: "De life", cat: "Кафе", addr: "К. Орынқұлов, 92", mean: "the life — «өмір» деген мағынада болуы мүмкін", sells: "Кафе, қуырылған балық", lat: 43.01768, lng: 71.51595 },
  { k: 5, name: "NM beauty", cat: "Сұлулық салоны", addr: "К. Орынқұлов, 9а", mean: "NM — бас әріптер, beauty — сұлулық → «NM сұлулық салоны»", sells: "Шаштараз, сұлулық қызметтері", lat: 43.01370, lng: 71.51310 },
  { k: 6, name: "Besmart", cat: "Дүкен", addr: "Байзақ батыр, 115/3", mean: "be smart — «ақылды бол»", sells: "Әмбебап дүкен (супермаркет)", lat: 42.99835, lng: 71.50965 },
  { k: 7, name: "Barbershop", cat: "Ерлер шаштаразы", addr: "Байзақ батыр, 187а", mean: "barber — шаштараз шебері, shop — орын → «ерлер шаштаразы»", sells: "Ерлерге шаш алу, сақал түзету", lat: 43.00545, lng: 71.51375 },
  { k: 8, name: "Salam Bro", cat: "Фаст-фуд", addr: "К. Орынқұлов, 19г", mean: "salam — сәлем, bro (brother) — бауырым → «Сәлем, бауырым»", sells: "Бургер, хот-дог, фри, наггетс", lat: 43.01437, lng: 71.51380 },

  { k: 0, name: "Ailin kids", cat: "Киім", addr: "К. Орынқұлов, 44а", mean: "Айлин — есім, kids — балалар", sells: "Балалар киімі", lat: 43.01548, lng: 71.51432 },
  { k: 0, name: "Mama time", cat: "Киім", addr: "К. Орынқұлов, 29а", mean: "mama — ана, time — уақыт → «Ана уақыты»", sells: "Аналар мен балаларға киім", lat: 43.01470, lng: 71.51380 },
  { k: 0, name: "Glamour", cat: "Киім", addr: "А. Суханбаев, 194а", mean: "glamour — сән, жарқын сұлулық", sells: "Киім", lat: null, lng: null },
  { k: 0, name: "Etor FootWear", cat: "Аяқ киім", addr: "Мекенжайы көрсетілмеген", mean: "footwear — аяқ киім", sells: "Аяқ киім", lat: null, lng: null },
  { k: 0, name: "Diara kids", cat: "Киім", addr: "С. Сейфуллин, 10", mean: "Диара — есім, kids — балалар", sells: "Балалар киімі", lat: null, lng: null },
  { k: 0, name: "350 Market", cat: "Дүкен", addr: "Әбілеков, 1г", mean: "market — дүкен, базар → «350 дүкені»", sells: "Әртүрлі тауарлар", lat: 43.01236, lng: 71.51306 },
  { k: 0, name: "Qapshyq Store", cat: "Телефон", addr: "Әбілеков, 1г", mean: "қапшық (қазақша) + store — дүкен", sells: "Телефондар, аксессуарлар", lat: 43.01228, lng: 71.51316 },
  { k: 0, name: "ICase", cat: "Телефон", addr: "Байзақ батыр, 111", mean: "case — қап → «телефон қабы»", sells: "Аксессуарлар, телефон жөндеу", lat: 42.99735, lng: 71.50850 },
  { k: 0, name: "Safiya beauty shop", cat: "Косметика", addr: "Байзақ батыр, 121", mean: "Сафия — есім, beauty shop — сұлулық дүкені", sells: "Косметика", lat: 42.99910, lng: 71.51060 },
  { k: 0, name: "Bellissimo flowers", cat: "Гүл", addr: "К. Орынқұлов, 19г", mean: "bellissimo (итальянша) — өте әдемі, flowers — гүлдер", sells: "Гүлдер", lat: 43.01446, lng: 71.51392 },
  { k: 0, name: "Ils_Flowers", cat: "Гүл", addr: "Байзақ батыр, 124а", mean: "flowers — гүлдер", sells: "Гүлдер", lat: 42.99970, lng: 71.51130 },
  { k: 0, name: "Aidaiflowers", cat: "Гүл", addr: "Байзақ батыр, 111", mean: "Айдай — есім, flowers — гүлдер", sells: "Гүлдер", lat: 42.99745, lng: 71.50862 },
  { k: 0, name: "Aida flowers", cat: "Гүл", addr: "К. Орынқұлов, 92", mean: "Аида — есім, flowers — гүлдер", sells: "Гүлдер", lat: 43.01776, lng: 71.51604 },
  { k: 0, name: "Love you flowers", cat: "Гүл", addr: "Ю. Гагарин, 53а", mean: "love you — «сені сүйемін», flowers — гүлдер", sells: "Гүлдер", lat: null, lng: null },
  { k: 0, name: "Maki Maki sushi & pizza", cat: "Фаст-фуд", addr: "Әбілеков, 1г", mean: "maki — суши түрі (жапонша), pizza — пицца", sells: "Суши, пицца", lat: 43.01244, lng: 71.51296 },
  { k: 0, name: "Anara food", cat: "Кондитерлік", addr: "К. Орынқұлов, 105а", mean: "Анара — есім, food — тамақ", sells: "Тәттілер, тағам", lat: 43.01830, lng: 71.51640 },
  { k: 0, name: "Ayaberry", cat: "Тәттілер", addr: "М. Ақбозов, 35", mean: "Ая — есім, berry — жидек", sells: "Шоколадтағы құлпынай", lat: null, lng: null },
  { k: 0, name: "Aru salon", cat: "Сұлулық салоны", addr: "К. Орынқұлов көшесі", mean: "ару (қазақша) — сұлу, salon — салон → «Ару салоны»", sells: "Сұлулық қызметтері", lat: 43.01600, lng: 71.51480 },
  { k: 0, name: "Chip", cat: "Сервис орталығы", addr: "К. Орынқұлов, 19г", mean: "chip — микросхема", sells: "Телефон жөндеу", lat: 43.01428, lng: 71.51368 },
  { k: 0, name: "Fitness Oasis", cat: "Спорт", addr: "Байзақ батыр, 105", mean: "fitness — дене шынықтыру, oasis — оазис", sells: "Фитнес клуб", lat: 42.99608, lng: 71.50713 },
  { k: 0, name: "Gank Cybersport", cat: "Компьютерлік клуб", addr: "Байзақ батыр, 110а", mean: "gank — ойын сленгі, cybersport — киберспорт", sells: "Компьютерлік ойындар", lat: 42.99702, lng: 71.50828 },
  { k: 0, name: "Aec High School Bayzak", cat: "Жеке мектеп", addr: "Байзақ батыр, 115а", mean: "high school — жоғары сынып мектебі", sells: "Жеке мектеп", lat: 42.99810, lng: 71.50940 },
  { k: 0, name: "School Ford", cat: "Білім орталығы", addr: "Байзақ батыр, 110а", mean: "school — мектеп, ford — өткел", sells: "Қосымша сабақтар", lat: 42.99695, lng: 71.50842 },
  { k: 0, name: "O`key English", cat: "Тіл мектебі", addr: "Байзақ батыр, 110а", mean: "okay — «жақсы», English — ағылшын тілі", sells: "Ағылшын тілі курстары", lat: 42.99722, lng: 71.50802 }
];
