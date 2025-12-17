import axios from 'axios';

const fetchAdvert = async () => {
  const url = window.config.hilightJson.externalAdvertUrl;
  try {
    const adv = await axios.get(url);
    console.log('GOT ADVERTS');
    return adv;
  } catch (e) {
    console.log('FAILED ADVERTS', e);
    return [];
  }
};

export const HttpService = {
  fetchAdvert,
};
