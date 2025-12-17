import React, { useEffect, useState } from 'react';
import { AppDataContext } from './AppDataContext';
import { ArtigioParser } from 'artigio-cms-parser';
import { ArtigioHelpers } from '../../helpers/ArtigioHelpers';
import { HttpService } from '../../services/http.service';

export const AppDataContextProvider = ({ children }) => {
  // console.log('AppDataContextProvider', window.config);

  const artigio = new ArtigioParser({
    dataJson: window.config.presentationJson,
    keyPrefix: 'm2w-mini-',
    assetsPath: window.config.assetsPath,
  });

  // console.log(window.config.rootPath);

  const [artigioData] = useState(artigio);
  const [currentLang, setCurrentLang] = useState(artigio.getDefaultLanguage().tag);
  const [nextLang, setNextLang] = useState('en');
  const [isFontBigger, setIsFontBigger] = useState(false);
  const [advertList, setAdvertList] = useState([]);
  const [threeStatesCurrentFontIndex, setThreeStatesCurrentFontIndex ] = useState(0)
  const fontThreeStates = [ 'normal', 'big', 'large'];

  // useEffect(() => {
  //   HttpService.fetchAdvert().then((response) => {
  //     // if response not null then set data??
  //     let data = [];
  //     console.log(response);
  //     if (response.length !== 0) {
  //       response?.data.map((a) => {
  //         a.hostnames.map((hostname) => {
  //           if (hostname === window.config.hostname) {
  //             data.push(a.materials);
  //           }
  //         });
  //       });
  //       setAdvertList(data.flat());
  //     } else {
  //       setAdvertList([]);
  //     }
  //   });
  // }, []);

  useEffect(() => {
    const fetchAdverts = async () => {
      try {
        const response = await HttpService.fetchAdvert();
        let data = [];
        if (response?.data?.length) {
          data = response.data.flatMap((a) =>
            a.hostnames.includes(window.config.hostname) ? a.materials : []
          );
        }
        setAdvertList(data);
      } catch (error) {
        console.error('Failed to fetch advertisements:', error);
        setAdvertList([]); // If data fetch failed
      }
    };
    fetchAdverts();
  }, []);
  
  

  const toggleFont = () => {
    setIsFontBigger(!isFontBigger);
    // console.log(isFontBigger);
  };

  const toggleFontThreeStates = () => {
    setThreeStatesCurrentFontIndex(prev => (prev + 1) % fontThreeStates.length);
    return toggleFontThreeStates[threeStatesCurrentFontIndex]
  }

  const toggleIsFontBigger = () => {
    setIsFontBigger(false);
  };

  const changeLangToDefault = (defaultLang) => {
    const modelHasLang = artigioData.getLanguageList()?.find((lang) => lang.tag === defaultLang);
    if (modelHasLang) {
      setCurrentLang(modelHasLang.tag);
      setNextLang('en');
    }
  };
  const langList = artigioData.getLanguageList();

  //caroussel style lang change
  const changeLang = () => {
    const langList = artigioData.getLanguageList();
    // index of current item
    const currentIndex = langList.indexOf(langList.find((lang) => lang.tag === currentLang));
    const nextIndex = (currentIndex + 1) % langList.length;
    setCurrentLang(langList[nextIndex].tag);
    setNextLang(langList[(currentIndex + 2) % langList.length].tag);
  };

  const getFilePath = (fileName) => {
    if (fileName) {
      return ArtigioHelpers.joinPath(fileName);
    }
  };
  // // GET SCREENSAVER FROM JSON
  // const screensaver = window.config.presentationJson.screensavers.flatMap((s) => s.subModules[1].files);
  // const screensaverTime = parseInt(window.config.presentationJson.screensavers.flatMap((s) => s.subModules[0].number), 10);
  // console.log(screensaver, screensaverTime);

  return (
    <AppDataContext.Provider
      value={{
        screens: {
          home: artigioData.getAllLangScreenData('home', true)[currentLang],
          // screensaver: {content: screensaver, time: screensaverTime},
        },
        artigioData: artigioData,
        currentLang: currentLang,
        nextLang: nextLang,
        langList: langList,
        getFilePath: getFilePath,
        changeLang: changeLang,
        setCurrentLang: setCurrentLang,
        changeLangToDefault: changeLangToDefault,
        isFontBigger: isFontBigger,
        toggleIsFontBigger: toggleIsFontBigger,
        toggleFont: toggleFont,
        toggleFontThreeStates: toggleFontThreeStates,
        threeStatesCurrentFont: fontThreeStates[threeStatesCurrentFontIndex],
        setThreeStatesCurrentFontIndex: setThreeStatesCurrentFontIndex,
        advertData: advertList,
        contrastColor: '#FFFB00',
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};
