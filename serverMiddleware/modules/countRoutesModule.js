const filesystem = require('fs');

module.exports = (directory1, directory2, callback) => {
  filesystem.readdir(directory1, (error, list) => {
    if (error) {return callback(error);}
    const finalList = [];

    list.forEach((item) => {
      const isCacheFile = item === '.DS_Store';
      const isNuxtFolder = item === '_nuxt';
      const isFavicon =
        item === 'favicon-16x16.png' ||
        item === 'favicon-32x32.png' ||
        item === 'favicon.ico';
      const isSmartphoneIcon =
        item === 'android-chrome-192x192.png' ||
        item === 'android-chrome-512x512.png' ||
        item === 'apple-touch-icon.png' ||
        item === 'mstile-150x150.png' ||
        item === 'safari-pinned-tab.svg';
      const isConfigFile =
        item === 'browserconfig.xml' || item === 'site.webmanifest';
      const isAssetsFolder = item === 'img';
      const isArticlesFolder = item === 'articles';
      const isPayloadFile = item.includes('_payload.js');

      if (
        isCacheFile ||
        isNuxtFolder ||
        isFavicon ||
        isSmartphoneIcon ||
        isConfigFile ||
        isAssetsFolder ||
        isArticlesFolder ||
        isPayloadFile
      ) {
        return;
      }

      finalList.push(item);
    });

    const pageRoutes = finalList.length;

    if (!directory2) {return callback(null, pageRoutes);}
    filesystem.readdir(directory2, (error, list) => {
      if (error) {return callback(error);}

      const articleRoutes = list.length;

      const totalRoutes = pageRoutes + articleRoutes;
      callback(null, totalRoutes);
    });
  });
};
