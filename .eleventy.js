module.exports = (eleventyConfig) => {
  eleventyConfig.addLayoutAlias("nav", "nav.njk");
  eleventyConfig.addPassthroughCopy("./src/static");
  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
};
