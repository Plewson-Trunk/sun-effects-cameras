const { contextBridge } = require('electron');
const rootPath = require('electron-root-path').rootPath;
const path = require('path');
const fs = require('fs');
const os = require('os');
// GET isDev FROM main.js
const isDev = process.argv.includes('--isDev=true');

const hilightJson = require(isDev ? './hilight.json' : path.join(__dirname, '../../hilight.json'));
const presJson = require(
  isDev ? './content/presentation.json' : path.join(__dirname, '../../content/presentation.json')
);
// require(isDev ? './hilight.json' : path.join(__dirname, '../../hilight.json'));

const getFileFromAbsolutePath = (pathToFile) => {
  return new Promise((resolve, reject) => {
    try {
      resolve(JSON.parse(fs.readFileSync(pathToFile, 'utf8')));
    } catch (e) {
      reject(e);
    }
  });
};

// console.log('jestem isDev w preloadzie: ', isDev);

const getPresentationJson = () => {
  return path.join(rootPath, 'content', 'presentation.json');
};

console.log(path.join(rootPath, 'content', 'presentation.json'));

// (async () => {
//   const presentationJson = await getFileFromAbsolutePath(getPresentationJson());
//   contextBridge.exposeInMainWorld('config', {
//     presentationJson: presJson,
//     rootPath: rootPath,
//     contentPath: path.join(rootPath, 'content'),
//     hostname: os.hostname(),
//     hilightJson: hilightJson,
//   });
// })();

contextBridge.exposeInMainWorld('config', {
  presentationJson: presJson,
  rootPath: rootPath,
  contentPath: isDev ? path.join(rootPath, 'content') : path.join(rootPath, '../../content'),
  assetsPath: isDev ? path.join(rootPath) : path.join(rootPath, '../..'),
  hostname: os.hostname(),
  hilightJson: hilightJson,
});
