export default {
  layout: "entry.njk",
  kind: "article",
  eleventyComputed: {
    lang: data => data.page.filePathStem.split("/")[2],
    permalink: data => (data.lang === "zh" ? "/zh" : "") + "/notes/" + data.page.fileSlug + "/"
  }
};
