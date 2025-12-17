export const ArtigioHelpers = {
  getArtigioData: () => {
    return window.config.presentationJson;
  },
  getRootPath: () => {
    return window.config.rootPath;
  },
  joinPath: (...args) => {
    return window.config.contentPath;
  },
};
