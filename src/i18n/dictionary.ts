// Тексти першого екрана: українська й англійська. Ключі однакові в обох мовах.
export type Lang = "uk" | "en";

export const dictionary = {
  uk: {
    "logo.name": "Яна Панченко",
    "logo.role": "UX/UI дизайнер",
    "nav.works": "Роботи",
    "nav.services": "Послуги",
    "nav.process": "Процес",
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
    "page.title": "Яна Панченко — UX/UI дизайнер",
  },
  en: {
    "logo.name": "Yana Panchenko",
    "logo.role": "UX/UI designer",
    "nav.works": "Works",
    "nav.services": "Services",
    "nav.process": "Process",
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
    "page.title": "Yana Panchenko — UX/UI designer",
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type DictionaryKey = keyof (typeof dictionary)["uk"];
