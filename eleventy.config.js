const locale = {en: "en", zh: "zh-CN"};
const dateFormat = Object.fromEntries(
  Object.entries(locale).map(([lang, tag]) => [lang, new Intl.DateTimeFormat(tag, {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC"
  })])
);

export default function (config) {
  config.addFilter("newNoteUrl", (template, lang) => {
    const query = new URLSearchParams({value: template});
    return `https://github.com/Mousse23333/mousse23333.github.io/new/main/src/notes/${lang}?${query}`;
  });
  config.addPassthroughCopy("assets");
  config.addPassthroughCopy("exam-grader");
  config.addPassthroughCopy("styles.css");
  config.addFilter("dateLabel", (date, lang) => dateFormat[lang].format(date));
  config.addFilter("isoDate", date => date.toISOString().slice(0, 10));
  config.addFilter("translation", (entries, slug) => entries.find(entry => entry.fileSlug === slug));
  for (const [lang, name] of [["en","notesEn"], ["zh","notesZh"]]) {
    config.addCollection(name, collection => collection.getFilteredByGlob(`src/notes/${lang}/*.md`)
      .sort((a, b) => b.date - a.date || a.fileSlug.localeCompare(b.fileSlug, "en")));
  }
  return {dir: {input: "src", output: "_site"}, markdownTemplateEngine: false};
}
