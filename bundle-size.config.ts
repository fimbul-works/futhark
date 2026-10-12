export default {
  groups: [
    {
      name: "Bundles",
      include: ["bundles/bundle.js", "bundles/buffers.js"],
    },
    {
      name: "Alphabets",
      include: ["bundles/*.js"],
      exclude: ["bundles/bundle.js", "bundles/buffers.js"],
    },
  ],
  minify: true,
};
