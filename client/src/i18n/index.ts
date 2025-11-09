import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "./locales/en.json";
import zh from "./locales/zh.json";

i18n
    .use(LanguageDetector) // 检测用户浏览器语言
    .use(initReactI18next) // 绑定 React
    .init({
        resources: {
            en: { translation: en },
            zh: { translation: zh },
        },
        fallbackLng: "en", // 找不到语言时默认英文
        detection: {
            // 检测顺序：localStorage > navigator.language
            order: ["localStorage", "navigator"],
            caches: ["localStorage"],
        },
        interpolation: {
            escapeValue: false, // React 已经自动防 XSS
        },
    });

export default i18n;
