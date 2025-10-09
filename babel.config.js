module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      "nativewind/babel",
      // 👇 Este plugin es importante con expo-router
      require.resolve("expo-router/babel"),
    ],
  };
};
