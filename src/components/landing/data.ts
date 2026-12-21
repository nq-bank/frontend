import type { ComponentType } from "react";
import {
  AccountBalance,
  AccountBalanceWallet,
  SwapHoriz,
  CreditCard,
  Redeem,
  Headset,
  Security,
  ShowChart,
  Smartphone,
  Timer,
  TrendingUp,
} from "@mui/icons-material";

export type IconType = ComponentType<{ className?: string }>;

export const navLinks = [
  { href: "#products", label: "Карты" },
  { href: "#products", label: "Кредиты" },
  { href: "#calculator", label: "Вклады" },
  { href: "#products", label: "Инвестиции" },
  { href: "#faq", label: "Поддержка" },
];

export const appStores = ["RuStore", "App Store", "Google Play"];

export const appChips = ["Вклады", "Инвестиции", "Мобайл", "Страхование", "Выписки"];

export const cardSkins = [
  {
    id: "noir",
    name: "Noir",
    dot: "#17171b",
    card: { background: "#17171b", color: "#f2f3f5" },
    chip: { background: "#ffdd2d" },
    logoMark: { color: "#ffdd2d" },
    secondaryDot: { background: "rgba(255, 255, 255, 0.25)" },
    label: { color: "rgba(255, 255, 255, 0.6)" },
  },
  {
    id: "sunrise",
    name: "Sunrise",
    dot: "#ffdd2d",
    card: { background: "#ffdd2d", color: "#17171b" },
    chip: { background: "rgba(23, 23, 27, 0.85)" },
    logoMark: { color: "#17171b" },
    secondaryDot: { background: "rgba(23, 23, 27, 0.2)" },
    label: { color: "rgba(23, 23, 27, 0.6)" },
  },
  {
    id: "ocean",
    name: "Ocean",
    dot: "#123a6b",
    card: {
      background: "linear-gradient(135deg, #16406e, #0a1c38)",
      color: "#f2f3f5",
    },
    chip: { background: "rgba(255, 255, 255, 0.25)" },
    logoMark: { color: "#ffdd2d" },
    secondaryDot: { background: "rgba(255, 255, 255, 0.3)" },
    label: { color: "rgba(255, 255, 255, 0.7)" },
  },
  {
    id: "aurora",
    name: "Aurora",
    dot: "#0891b2",
    card: {
      background: "linear-gradient(135deg, #0f766e, #0891b2, #334155)",
      color: "#f2f3f5",
    },
    chip: { background: "rgba(255, 255, 255, 0.25)" },
    logoMark: { color: "#ffdd2d" },
    secondaryDot: { background: "rgba(255, 255, 255, 0.3)" },
    label: { color: "rgba(255, 255, 255, 0.7)" },
  },
];

export type Product = {
  icon: IconType;
  title: string;
  badge: string;
  highlight: string;
  description: string;
  details: string[];
  cta: string;
  visual: "steps" | "spark" | "quotes";
};

export const products: Product[] = [
  {
    icon: AccountBalanceWallet,
    title: "Кредит наличными",
    badge: "Онлайн",
    highlight: "Ставка от 5,9%",
    description: "До 5 000 000 ₽ на срок до 7 лет, без справок и поручителей.",
    details: ["Деньги в день одобрения"],
    cta: "Оформить кредит",
    visual: "steps",
  },
  {
    icon: AccountBalance,
    title: "Вклад",
    badge: "Выгодно",
    highlight: "До 16% годовых",
    description: "Пополнение и снятие процентов без потери ставки.",
    details: ["Страхование вкладов", "Открытие за 3 минуты"],
    cta: "Открыть вклад",
    visual: "spark",
  },
  {
    icon: ShowChart,
    title: "Инвестиции",
    badge: "Новое",
    highlight: "Комиссия 0%",
    description: "Акции и облигации с нуля: готовые стратегии и обучение.",
    details: ["Старт от 1 000 ₽", "Готовые портфели"],
    cta: "Открыть счёт",
    visual: "quotes",
  },
];

export const cashbackCategories = [
  { name: "Рестораны", rate: 15 },
  { name: "Такси", rate: 10 },
  { name: "Развлечения", rate: 7 },
  { name: "Продукты", rate: 5 },
];

export const creditSteps = [
  { label: "Анкета", done: true },
  { label: "Решение за 2 минуты", done: true },
  { label: "Деньги на карте", done: false },
];

export const depositSparkPoints = [4, 6, 5, 8, 10, 9, 12, 14, 13, 16, 18, 20];

export const investmentQuotes = [
  { name: "Газпром", price: "95 ₽", delta: "+1,04%", up: true },
  { name: "ЛУКОЙЛ", price: "5 390 ₽", delta: "+0,77%", up: true },
  { name: "IMOEX", price: "2 019 pt", delta: "−0,2%", up: false },
];

export const features: { icon: IconType; title: string; text: string }[] = [
  {
    icon: Redeem,
    title: "Кэшбэк рублями",
    text: "До 15% у партнёров и 5% в избранной категории, без баллов и условий.",
  },
  {
    icon: SwapHoriz,
    title: "Переводы без комиссии",
    text: "До 100 000 ₽ в месяц на любые карты других банков по номеру телефона.",
  },
  {
    icon: Timer,
    title: "Онлайн за 5 минут",
    text: "Открыть карту, счёт или вклад можно из приложения, без визита в офис.",
  },
  {
    icon: Smartphone,
    title: "Приложение №1",
    text: "Переводы, платежи и аналитика расходов в три касания.",
  },
  {
    icon: Headset,
    title: "Поддержка 24/7",
    text: "Живые люди отвечают круглосуточно, даже 1 января.",
  },
  {
    icon: Security,
    title: "Безопасность",
    text: "Биометрия, антифрод-система и страхование вкладов государства.",
  },
];

export const faqItems = [
  {
    question: "Как стать клиентом NQ Банка?",
    answer:
      "Скачайте приложение, заполните анкету и сделайте селфи с паспортом. Карта будет готова за 5 минут, курьер доставит её на следующий день.",
  },
  {
    question: "Сколько стоит обслуживание карты?",
    answer:
      "0 ₽ при покупках от 10 000 ₽ в месяц или при остатке от 30 000 ₽. Иначе обслуживание стоит 99 ₽ в месяц. Условия напоминаем заранее в приложении.",
  },
  {
    question: "Как начисляется кэшбэк?",
    answer:
      "До 15% у партнёров, 5% в избранной категории, которую вы меняете каждый месяц, и 1% за все остальные покупки. Кэшбэк начисляем рублями на счёт в начале месяца.",
  },
  {
    question: "Насколько безопасен NQ Банк?",
    answer:
      "Мы используем биометрию, антифрод-систему на базе нейросетей и подтверждение операций. Вклады застрахованы государством до 1,4 млн ₽.",
  },
  {
    question: "Можно ли снять деньги без карты?",
    answer:
      "Да, снимайте наличные без карты в банкоматах NQ Банка по QR-коду из приложения. Комиссия 0 ₽.",
  },
  {
    question: "Что нужно для кредита?",
    answer:
      "Только паспорт: заявка оформляется онлайн, решение приходит за 2 минуты. Деньги выдадим на карту в день одобрения.",
  },
];

export const footerColumns = [
  {
    title: "Клиентам",
    links: [
      { label: "Дебетовые карты", href: "#products" },
      { label: "Кредиты", href: "#products" },
      { label: "Вклады и счета", href: "#calculator" },
      { label: "Инвестиции", href: "#products" },
      { label: "Платежи и переводы", href: "#features" },
    ],
  },
  {
    title: "Сервисы",
    links: [
      { label: "Курсы валют", href: "#calculator" },
      { label: "Страхование", href: "#features" },
      { label: "Мобайл", href: "#app" },
      { label: "Кэшбэк-партнёры", href: "#products" },
      { label: "Бизнесу", href: "#features" },
    ],
  },
  {
    title: "О банке",
    links: [
      { label: "О NQ Банке", href: "#top" },
      { label: "Вакансии", href: "#faq" },
      { label: "Пресс-центр", href: "#faq" },
      { label: "Реквизиты", href: "#faq" },
      { label: "Отделения и банкоматы", href: "#app" },
    ],
  },
  {
    title: "Поддержка",
    links: [
      { label: "Чат в приложении", href: "#app" },
      { label: "Форма обратной связи", href: "#faq" },
      { label: "Безопасность", href: "#features" },
      { label: "Вопрос-ответ", href: "#faq" },
    ],
  },
];

/* Утилиты-иконки для других секций */
export const productIcons = { CreditCard, AccountBalance, TrendingUp };
