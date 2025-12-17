const path = require('path');
const fs = require('fs');
const fse = require('./node_modules/fs-extra');

const packageName = process.env.npm_package_name;
const platform = process.platform;
const packageArch = process.arch;

const packageToCopy = [
  '@electron',
  '@serialport',
  'electron-is-dev',
  'electron-is-packaged',
  'electron-root-path',
  'node-gyp-build',
  'serialport',
];

const extend = [];
const fullPackageName = packageName + '-' + platform + '-' + packageArch;

function copyHilightJson() {
  const sourcePath = path.join(__dirname, 'hilight.json');
  const destPath = path.join(__dirname, 'packages', fullPackageName, 'hilight.json');

  fs.copyFileSync(sourcePath, destPath);
}

function copyNodeModules() {
  // set source package path
  const sourcePath = path.join(__dirname, 'node_modules');
  // set destination package path
  const packagesPath = path.join(
    __dirname,
    'packages',
    fullPackageName,
    'resources',
    'app',
    'node_modules'
  );
  try {
    // make catalog
    fs.mkdirSync(packagesPath);
    const packages = [...packageToCopy, ...extend];
    packages.forEach(function (package) {
      const packageFullPath = path.join(sourcePath, package);
      const destFullPath = path.join(packagesPath, package);
      if (fs.existsSync(packageFullPath)) {
        fse.copySync(packageFullPath, destFullPath, { override: true }, function (err) {
          if (err) {
            console.error(err);
          } else {
            console.log('success!');
          }
        });
      }
    });
  } catch (e) {
    throw 'katalog juz istnieje';
  }
}

function copyContentCatalog() {
  const sourcePath = path.join(__dirname, 'content');
  const destPath = path.join(__dirname, 'packages', fullPackageName, 'content');
  try {
    fs.mkdirSync(destPath);
    fse.copySync(sourcePath, destPath, { override: true }, function (err) {
      if (err) {
        console.log(err);
      } else {
        console.log('success !');
      }
    });
  } catch (e) {
    throw 'katalog juz intnieje';
  }
}

// Copy backend folder and its contents
function copyBackend() {
  // 1. Source: The 'backend' folder in your project root
  const sourcePath = path.join(__dirname, 'backend');
  
  // 2. Destination: Inside resources/app/backend
  const destPath = path.join(
    __dirname,
    'packages',
    fullPackageName,
    'resources',
    'app',
    'backend'
  );

  console.log('Copying backend from:', sourcePath);
  console.log('To:', destPath);

  try {
    // Check if backend exists
    if (fs.existsSync(sourcePath)) {
      // Ensure destination folder exists
      fse.ensureDirSync(destPath);
      
      // Copy the whole folder (covers .exe and any potential config/DLLs)
      fse.copySync(sourcePath, destPath, { override: true });
      console.log('Backend copy success!');
    } else {
      console.error(`CRITICAL: Backend folder not found at ${sourcePath}`);
      // Throw error to stop build if backend is missing
      throw new Error("Backend executable missing");
    }
  } catch (e) {
    console.error('Error copying backend:', e);
    throw e;
  }
}


copyNodeModules();
copyHilightJson();
copyContentCatalog();
copyBackend();