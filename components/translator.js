const americanOnly = require("./american-only.js");
const britishOnly = require("./british-only.js");
const americanToBritishSpelling = require("./american-to-british-spelling.js");
const americanToBritishTitles = require("./american-to-british-titles.js");

const britishToAmericanSpelling = Object.fromEntries(
  Object.entries(americanToBritishSpelling).map(([key, val]) => [val, key]),
);

const britishToAmericanTitles = Object.fromEntries(
  Object.entries(americanToBritishTitles).map(([key, val]) => [val, key]),
);

class Translator {
  translate(text, locale) {
    if (!text) return { error: "No text to translate" };
    if (locale !== "american-to-british" && locale !== "british-to-american") {
      return { error: "Invalid value for locale field" };
    }

    let translation = text;

    const dict = locale === "american-to-british" ? americanOnly : britishOnly;
    const spelling =
      locale === "american-to-british"
        ? americanToBritishSpelling
        : britishToAmericanSpelling;
    const titles =
      locale === "american-to-british"
        ? americanToBritishTitles
        : britishToAmericanTitles;
    const timeRegex =
      locale === "american-to-british"
        ? /(\d{1,2}):(\d{2})/g
        : /(\d{1,2})\.(\d{2})/g;

    // Titles
    if (locale === "american-to-british") {
      for (let [key, val] of Object.entries(titles)) {
        const regex = new RegExp(`${key.replace(/\./g, "\\.")}`, "gi");
        translation = translation.replace(regex, (match) => {
          const replacement =
            match[0] === match[0].toUpperCase()
              ? val[0].toUpperCase() + val.slice(1)
              : val;
          return `<span class="highlight">${replacement}</span>`;
        });
      }
    } else {
      // british-to-american — needs word boundaries to avoid matching "MrsKalyani"
      for (let [key, val] of Object.entries(titles)) {
        const regex = new RegExp(`\\b${key}\\b`, "gi");
        translation = translation.replace(regex, (match) => {
          const replacement =
            match[0] === match[0].toUpperCase()
              ? val[0].toUpperCase() + val.slice(1)
              : val;
          return `<span class="highlight">${replacement}</span>`;
        });
      }
    }

    // ✅ Unique Words
    for (let [key, val] of Object.entries(dict)) {
      const regex = new RegExp(`\\b${key}\\b`, "gi");
      translation = translation.replace(regex, (match) => {
        return `<span class="highlight">${val}</span>`;
      });
    }

    // ✅ Spelling Differences
    for (let [key, val] of Object.entries(spelling)) {
      const regex = new RegExp(`\\b${key}\\b`, "gi");
      translation = translation.replace(regex, (match) => {
        return `<span class="highlight">${val}</span>`;
      });
    }

    // ✅ Time format (e.g., 3:15 <-> 3.15)
    translation = translation.replace(timeRegex, (match) => {
      const swapped =
        locale === "american-to-british"
          ? match.replace(":", ".")
          : match.replace(".", ":");
      return `<span class="highlight">${swapped}</span>`;
    });

    // ✅ No changes = good message
    if (translation === text)
      return { text, translation: "Everything looks good to me!" };
    return { text, translation };
  }
}

module.exports = Translator;