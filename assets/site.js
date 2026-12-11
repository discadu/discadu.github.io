const languageButtons = document.querySelectorAll("[data-language]");
function selectLanguage(language) {
  document.documentElement.lang = language;
  document.title = language === "en" ? "In Seventy-Seven · DISCADU" : "В семьдесят седьмом · DISCADU";
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}
selectLanguage(new URL(location.href).searchParams.get("lang") === "en" ? "en" : "ru");
for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    selectLanguage(language);
    const url = new URL(location.href);
    if (language === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  });
}
