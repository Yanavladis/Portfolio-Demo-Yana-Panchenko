// Тексти першого екрана: українська й англійська. Ключі однакові в обох мовах.
export type Lang = "uk" | "en";

export const dictionary = {
  uk: {
    "logo.name": "Яна Панченко",
    "logo.role": "UX/UI дизайнер",
    "nav.works": "Роботи",
    "nav.services": "Послуги",
    "nav.contact": "Контакти",
    "nav.about": "Про мене",
    "nav.order": "Замовити",
    "hero.t1": "Дизайн,",
    "hero.t2": "що працює",
    "hero.t3": "на вас",
    "hero.tag": "Аналіз. Стратегія. Дизайн.",
    "hero.lead":
      "Проєктую зрозумілі інтерфейси для бізнесу, допомагаючи ефективно виділитися серед конкурентів.",
    "hero.works": "Дивитись роботи",
    "hero.discuss": "Обговорити проєкт",
    "chip.city": "Київ.Україна",
    "chip.mode": "Фріланс/ Найм",
    "chip.remote": "Дистанційно",
    "cases.title": "Кейси",
    "case1.title": "Лендінг мерчу - для Фокстрот",
    "case1.text":
      "Проєкт гармонійно поєднує яскравий візуальний стиль та інтуїтивно зрозумілий інтерфейс.",
    "case2.title": "Редизайн сайту для перукарні - Look At Me",
    "case2.text":
      "Створено стильний та функціональний інтерфейс, який відповідає преміальному рівню послуг.",
    "case3.title": "Лендінг для кав'ярні - Park Coffee",
    "case3.text":
      "Зручні сценарії бронювання столика та перегляду відгуків допомагають гостям швидко обрати час для візиту.",
    "case4.title": "Сервіс для пошуку дитячих гуртків - Kinder Clubs",
    "case4.text":
      "Зроблено пошук та бронювання дитячих гуртків простим, швидким та наочним.",
    "case5.title": "Мобільний застосунок для подорожей - TravelPlan",
    "case5.text":
      "Концепт застосунку для легкого планування подорожей і бронювання житла.",
    "cases.prev": "Попередні кейси",
    "cases.next": "Наступні кейси",
    "cases.start": "Це початок списку",
    "cases.end": "Це кінець списку",
    "cases.list": "Список кейсів",
    "about.title": "Про мене",
    "about.name": "Яна Панченко",
    "about.role": "UX/UI Дизайнер",
    "about.text":
      "Мій шлях у дизайні базується на унікальному фундаменті: 8 років власного бізнесу в ритейлі. Це дає мені глибоке розуміння комерційних цілей, болів підприємців, поведінки покупців та бізнес-процесів із середини.",
    "about.stat1.value": "8",
    "about.stat1.label": "років власного бізнесу в ритейлі",
    "about.stat2.value": "5",
    "about.stat2.label": "проєктів",
    "about.stat3.value": "1,5",
    "about.stat3.label": "року в UX/UI",
    "about.p1.title": "Бізнес-мислення",
    "about.p1.text":
      "Дивлюся на проєкт очима власника, фокусуючись на зручності користувача та прибутку компанії.",
    "about.p2.title": "Естетика і функціональність",
    "about.p2.text":
      "Поєдную привабливий візуальний стиль з інтуїтивно зрозумілою логікою.",
    "about.p3.title": "Комунікація та відповідальність",
    "about.p3.text":
      "Завжди на зв'язку, дотримуюся дедлайнів та супроводжую проєкт на всіх етапах.",
    "services.title": "Послуги",
    "services.s1.title": "UI/UX Дизайн",
    "services.s1.text":
      "Створення інтуїтивно зрозумілих, орієнтованих на користувача інтерфейсів, що залучають та приносять задоволення.",
    "services.s2.title": "Вебдизайн",
    "services.s2.text":
      "Побудова масштабованих дизайн-систем, що забезпечують цілісність та ефективність.",
    "services.s3.title": "Брендинг",
    "services.s3.text":
      "Побудова візуальної айдентики, яка об'єднує, надихає та залишає незабутнє враження.",
    "services.s4.title": "Інтерактивний дизайн",
    "services.s4.text":
      "Створення плавної, осмисленої взаємодії, що покращує користувацький досвід.",
    "services.s5.title": "Дизайн-системи",
    "services.s5.text":
      "Побудова візуальних дизайн-систем, що забезпечують цілісність та ефективність.",
    "services.s6.title": "Прототипування",
    "services.s6.text":
      "Перетворення ідей на інтерактивні прототипи для швидкої перевірки.",
    "tools.title": "Інструменти",
    "certificate.title": "Сертифікат",
    "certificate.text": "Курси UX/UI Дизайн від GoIT",
    "certificate.button": "Переглянути сертифікат",
    "process.title": "Процес",
    "process.list": "Кроки процесу роботи",
    "process.prev": "Попередній крок",
    "process.next": "Наступний крок",
    "process.goto": "Перейти до кроку",
    "process.of": "із",
    "process.s1.title": "Формулюємо задачу",
    "process.s1.text":
      "Визначаємо ціль проєкту і той результат, який треба отримати",
    "process.s1.cap1": "Формулюємо",
    "process.s1.cap2": "задачу",
    "process.s2.title": "Бриф або діалог",
    "process.s2.text":
      "Заповнюємо бриф або розбираємо задачу письмово",
    "process.s2.cap1": "Бриф",
    "process.s2.cap2": "або діалог",
    "process.s3.title": "Збираю референси",
    "process.s3.text":
      "Шукаю візуальні рішення та задаю напрямок",
    "process.s3.cap1": "Збираю",
    "process.s3.cap2": "референси",
    "process.s4.title": "Концепції",
    "process.s4.text":
      "Розробляю декілька концепцій на вибір, щоб визначитись яка точно підійде.",
    "process.s4.cap1": "Розробляю",
    "process.s4.cap2": "концепції",
    "process.s5.title": "Доробляємо",
    "process.s5.text":
      "Обираємо одне рішення та доводимо його до потрібного стану.",
    "process.s5.cap1": "Доробляємо",
    "process.s5.cap2": "рішення",
    "process.s6.title": "Завершальний етап",
    "process.s6.text":
      "Збираю весь дизайн та готую всі необхідні файли",
    "process.s6.cap1": "Завершальний",
    "process.s6.cap2": "етап",
    "process.s7.title": "Передача матеріалів",
    "process.s7.text":
      "Передаю файли в потрібних форматах та коротку інструкцію по використанню.",
    "process.s7.cap1": "Передача",
    "process.s7.cap2": "матеріалів",
    "contact.title": "Розкажіть про проєкт",
    "page.title": "Яна Панченко — UX/UI дизайнер",
  },
  en: {
    "logo.name": "Yana Panchenko",
    "logo.role": "UX/UI designer",
    "nav.works": "Works",
    "nav.services": "Services",
    "nav.contact": "Contacts",
    "nav.about": "About me",
    "nav.order": "Order",
    "hero.t1": "Design",
    "hero.t2": "that works",
    "hero.t3": "for you",
    "hero.tag": "Analysis. Strategy. Design",
    "hero.lead":
      "I design clear interfaces for business, helping you stand out effectively from the competition.",
    "hero.works": "View works",
    "hero.discuss": "Discuss a project",
    "chip.city": "Kyiv.Ukraine",
    "chip.mode": "Freelance / Hire",
    "chip.remote": "Remote",
    "cases.title": "Case studies",
    "case1.title": "Merch landing page - for Foxtrot",
    "case1.text":
      "The project blends a vivid visual style with an intuitive, easy-to-understand interface.",
    "case2.title": "Barbershop website redesign - Look At Me",
    "case2.text": "A stylish, functional interface that matches the premium level of the service.",
    "case3.title": "Landing page for a coffee shop - Park Coffee",
    "case3.text":
      "Convenient scenarios for booking a table and viewing reviews help guests quickly choose a time to visit.",
    "case4.title": "Kids' clubs search service - Kinder Clubs",
    "case4.text":
      "Searching and booking kids' clubs made simple, fast and clear.",
    "case5.title": "Mobile travel app - TravelPlan",
    "case5.text":
      "A concept of an app for easy trip planning and accommodation booking.",
    "cases.prev": "Previous case studies",
    "cases.next": "Next case studies",
    "cases.start": "This is the start of the list",
    "cases.end": "This is the end of the list",
    "cases.list": "List of case studies",
    "about.title": "About me",
    "about.name": "Yana Panchenko",
    "about.role": "UX/UI Designer",
    "about.text":
      "My path in design rests on a unique foundation: 8 years of running my own retail business. It gives me a deep understanding of commercial goals, the pains of entrepreneurs, buyer behaviour and business processes from the inside.",
    "about.stat1.value": "8",
    "about.stat1.label": "years of my own retail business",
    "about.stat2.value": "5",
    "about.stat2.label": "projects",
    "about.stat3.value": "1.5",
    "about.stat3.label": "years in UX/UI",
    "about.p1.title": "Business thinking",
    "about.p1.text":
      "I look at a project through the owner's eyes, focusing on user convenience and company profit.",
    "about.p2.title": "Aesthetics and function",
    "about.p2.text":
      "I combine an attractive visual style with intuitive logic.",
    "about.p3.title": "Communication and responsibility",
    "about.p3.text":
      "Always in touch, I keep deadlines and support the project at every stage.",
    "services.title": "Services",
    "services.s1.title": "UI/UX design",
    "services.s1.text":
      "Creating intuitive, user-focused interfaces that engage and delight.",
    "services.s2.title": "Web design",
    "services.s2.text":
      "Building scalable design systems that keep products consistent and efficient.",
    "services.s3.title": "Branding",
    "services.s3.text":
      "Building a visual identity that unites, inspires and leaves a lasting impression.",
    "services.s4.title": "Interactive design",
    "services.s4.text":
      "Creating smooth, meaningful interactions that improve the user experience.",
    "services.s5.title": "Design systems",
    "services.s5.text":
      "Building visual design systems that ensure consistency and efficiency.",
    "services.s6.title": "Prototyping",
    "services.s6.text":
      "Turning ideas into interactive prototypes for quick validation.",
    "tools.title": "Tools",
    "certificate.title": "Certificate",
    "certificate.text": "UX/UI Design courses by GoIT",
    "certificate.button": "View certificate",
    "process.title": "Process",
    "process.list": "Steps of the work process",
    "process.prev": "Previous step",
    "process.next": "Next step",
    "process.goto": "Go to step",
    "process.of": "of",
    "process.s1.title": "Defining the task",
    "process.s1.text":
      "We set the project goal and the result you need",
    "process.s1.cap1": "Defining",
    "process.s1.cap2": "the task",
    "process.s2.title": "Brief or dialogue",
    "process.s2.text":
      "We fill in a brief or go through the task in writing",
    "process.s2.cap1": "Brief",
    "process.s2.cap2": "or dialogue",
    "process.s3.title": "Gathering references",
    "process.s3.text":
      "I look for visual solutions and set the direction",
    "process.s3.cap1": "Gathering",
    "process.s3.cap2": "references",
    "process.s4.title": "Concepts",
    "process.s4.text":
      "I develop several concepts to choose from, so we can decide which one fits best.",
    "process.s4.cap1": "Developing",
    "process.s4.cap2": "concepts",
    "process.s5.title": "Refinement",
    "process.s5.text":
      "We pick one solution and bring it to the needed state.",
    "process.s5.cap1": "Refining",
    "process.s5.cap2": "the solution",
    "process.s6.title": "Final stage",
    "process.s6.text":
      "I assemble the whole design and prepare all the necessary files",
    "process.s6.cap1": "Final",
    "process.s6.cap2": "stage",
    "process.s7.title": "Handover",
    "process.s7.text":
      "I hand over the files in the needed formats with short usage instructions.",
    "process.s7.cap1": "Handover",
    "process.s7.cap2": "of materials",
    "contact.title": "Tell me about your project",
    "page.title": "Yana Panchenko — UX/UI designer",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type DictionaryKey = keyof (typeof dictionary)["uk"];
