type Text = { mr: string; en: string };

export type Recording = {
  who: Text;
  minutes: number;
  url: string;
  // Where the hymn comes in a longer recording, or how the recording differs from the page.
  note?: Text;
};

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const spotify = (id: string) => `https://open.spotify.com/track/${id}`;

const GURUKULAM: Text = { mr: 'EBRVVDS गुरुकुलातले वैदिक', en: 'Reciters of the EBRVVDS Gurukulam' };
const NAMBUTIRI: Text = {
  mr: 'नंबूतिरी वैदिक: के. एम. वासुदेवन, जातवेदन आणि एन. एम. परमेश्वरन',
  en: 'The Nambūtiri reciters K. M. Vasudevan, Jathavedan and N. M. Parameswaran',
};
const GHANAPATI: Text = { mr: '‘द घनपाठी’ (The Ghanapati) या संस्थेचे वैदिक पंडित', en: 'The Vedic pandits of The Ghanapati' };
const CHALLAKERE: Text = { mr: 'चळ्ळकेरे बंधू', en: 'The Challakere Brothers' };
const KASHI: Text = { mr: 'काशीचे वैदिक (वेद वृंद)', en: 'Priests of Kashi (Ved Vrind)' };
const SHAUNAKA: Text = { mr: 'अथर्ववेदाच्या शौनक शाखेचे संपूर्ण पठण', en: 'A complete recitation of the Śaunaka Atharvaveda' };

const place = (mr: string, en: string): Text => ({ mr, en });

export const LISTEN: Record<string, Recording[]> = {
  'purusha-sukta': [
    { who: CHALLAKERE, minutes: 5, url: yt('jJ1hxYOifuI') },
    { who: GURUKULAM, minutes: 4, url: yt('Yf3VzdyQnBk') },
    { who: KASHI, minutes: 3, url: spotify('0WD1EeWtJDLjso0XLYuk2D') },
  ],
  'nasadiya-sukta': [
    { who: NAMBUTIRI, minutes: 58, url: yt('yVodWTkmN7M'), note: place('यात दहाव्या मंडलातली सूक्ते ११८ ते १४२ आहेत. हे सूक्त त्यात बारावे येते.', 'This has hymns 118 to 142 of Book 10. This hymn is the twelfth of them.') },
  ],
  'hiranyagarbha-sukta': [
    { who: GURUKULAM, minutes: 4, url: yt('HR_1CSAmo-E') },
    { who: KASHI, minutes: 3, url: spotify('5MgeT0Lsq5V4cw0ngvn5TQ') },
  ],
  'asya-vamiya-sukta': [
    { who: NAMBUTIRI, minutes: 17, url: yt('CL8Kfipm-ic'), note: place('यात सूक्ताच्या सगळ्या ५२ ऋचा आहेत.', 'This has all 52 verses of the hymn.') },
  ],
  'agni-sukta': [{ who: GURUKULAM, minutes: 2, url: yt('mspSD6OIetI') }],
  'gayatri-mantra': [
    { who: GHANAPATI, minutes: 9, url: yt('29-A4Yaz07c'), note: place('यात गायत्री मंत्र ३२ वेळा म्हटला आहे. पुढच्या दोन ऋचा त्यात नाहीत.', 'The Gāyatrī Mantra is said 32 times. The two verses that follow it are not included.') },
  ],
  'surya-sukta': [
    { who: NAMBUTIRI, minutes: 15, url: yt('fRu4rBLfCvU'), note: place('यात पहिल्या मंडलातली सूक्ते ११४ ते ११६ आहेत. हे सूक्त त्यात दुसरे येते.', 'This has hymns 114 to 116 of Book 1. This hymn is the second of them.') },
  ],
  'usha-sukta': [
    { who: NAMBUTIRI, minutes: 16, url: yt('a9pTRVEnuAY'), note: place('यात पहिल्या मंडलातली सूक्ते ११२ आणि ११३ आहेत. हे सूक्त त्यात दुसरे येते.', 'This has hymns 112 and 113 of Book 1. This hymn is the second of them.') },
  ],
  'indra-vritra-sukta': [
    { who: NAMBUTIRI, minutes: 16, url: yt('QLil4TXwdgE'), note: place('यात पहिल्या मंडलातली सूक्ते ३२ ते ३४ आहेत. हे सूक्त त्यात पहिले येते.', 'This has hymns 32 to 34 of Book 1. This hymn is the first of them.') },
  ],
  'vishnu-sukta': [{ who: GURUKULAM, minutes: 2, url: yt('daILbLDIBPU') }],
  'varuna-sukta': [{ who: GURUKULAM, minutes: 3, url: yt('2Um76O2dA7A') }],
  'soma-sukta': [{ who: GURUKULAM, minutes: 5, url: yt('SMZQo4yU1dA') }],
  'parjanya-sukta': [{ who: GURUKULAM, minutes: 4, url: yt('L-ZGLedr8w4') }],
  'shri-sukta': [
    { who: KASHI, minutes: 8, url: yt('hOjChrwFlAk') },
    { who: GURUKULAM, minutes: 9, url: yt('2Y6VTe0Zk_0') },
    { who: KASHI, minutes: 8, url: spotify('6Q0Yz7Ps7jSQ8rOFtfN1Hm') },
  ],
  'devi-sukta': [
    { who: GURUKULAM, minutes: 3, url: yt('s2mk7K0ye9U') },
    { who: GHANAPATI, minutes: 6, url: yt('9Cf30UbYnlg') },
    { who: KASHI, minutes: 2, url: spotify('30JCR1OKk12gUc6GA9GTtZ') },
  ],
  'ratri-sukta': [
    { who: KASHI, minutes: 1, url: yt('C3AtwdJ9McA') },
    { who: KASHI, minutes: 1, url: spotify('3nzFWRvIyOnehKrRO6zto0') },
    { who: GURUKULAM, minutes: 7, url: yt('zFILBM6pCDo'), note: place('यात खिल सूक्तातल्या जास्तीच्या ऋचाही आहेत.', 'This also has extra verses from the khila (appendix) hymn.') },
  ],
  'saraswati-sukta': [
    { who: NAMBUTIRI, minutes: 81, url: yt('W0aWkNU3KVg'), note: place('यात सहाव्या मंडलातली सूक्ते ४९ ते ७५ आहेत. हे सूक्त त्यात तेरावे येते.', 'This has hymns 49 to 75 of Book 6. This hymn is the thirteenth of them.') },
  ],
  'durga-sukta': [{ who: GHANAPATI, minutes: 3, url: yt('MN1o8b999mk') }],
  'medha-sukta': [
    { who: GHANAPATI, minutes: 3, url: yt('32l9dyXQJoI') },
    { who: CHALLAKERE, minutes: 2, url: yt('WN-nyOyIWp0') },
  ],
  'aksha-sukta': [
    { who: NAMBUTIRI, minutes: 70, url: yt('U6jdpqV0Jmg'), note: place('यात दहाव्या मंडलातली सूक्ते २१ ते ३९ आहेत. हे सूक्त त्यात चौदावे येते.', 'This has hymns 21 to 39 of Book 10. This hymn is the fourteenth of them.') },
  ],
  'manduka-sukta': [{ who: GURUKULAM, minutes: 4, url: yt('Lgrm5k90Lek') }],
  'vivaha-sukta': [
    { who: KASHI, minutes: 10, url: spotify('06Q4Hyg1YSddx6ebGs91PN') },
    { who: NAMBUTIRI, minutes: 57, url: yt('YzhfUcNmJ_Q'), note: place('यात दहाव्या मंडलातली सूक्ते ७४ ते ८७ आहेत. हे सूक्त त्यात बारावे येते.', 'This has hymns 74 to 87 of Book 10. This hymn is the twelfth of them.') },
  ],
  'yama-sukta': [
    { who: GURUKULAM, minutes: 3, url: yt('uiY3EulPdfM'), note: place('यात सूक्तातल्या निवडक ऋचा आहेत.', 'This has selected verses of the hymn.') },
    { who: NAMBUTIRI, minutes: 64, url: yt('xCbDJMW0s_M'), note: place('यात दहाव्या मंडलातली पहिली २० सूक्ते आहेत. हे सूक्त त्यात चौदावे येते.', 'This has the first 20 hymns of Book 10. This hymn is the fourteenth of them.') },
  ],
  'oshadhi-sukta': [{ who: GURUKULAM, minutes: 7, url: yt('iLugK4y82lE') }],
  'dana-sukta': [
    { who: NAMBUTIRI, minutes: 63, url: yt('Ydy000r7OSg'), note: place('यात दहाव्या मंडलातली सूक्ते १०० ते ११७ आहेत. हे सूक्त त्यात सगळ्यात शेवटी येते.', 'This has hymns 100 to 117 of Book 10. This hymn is the last of them.') },
  ],
  'nadi-sukta': [
    { who: NAMBUTIRI, minutes: 57, url: yt('YzhfUcNmJ_Q'), note: place('यात दहाव्या मंडलातली सूक्ते ७४ ते ८७ आहेत. हे सूक्त त्यात दुसरे येते.', 'This has hymns 74 to 87 of Book 10. This hymn is the second of them.') },
  ],
  'ganapati-atharvashirsha': [
    { who: KASHI, minutes: 8, url: yt('7nIZcKM-BiM') },
    { who: GHANAPATI, minutes: 21, url: yt('tWY32uVZLKI') },
  ],
  'mantra-pushpanjali': [
    { who: place('वेदाचार्य सखाराम, महेश्वर पाध्ये, वेदाचार्य जे. एच. जोशी आणि इतर', 'Vedacharya Sakharam, Maheshwar Padhye, Vedacharya J. H. Joshi and others'), minutes: 2, url: yt('kURkYujkP74') },
  ],
  'gananam-tva': [
    { who: GHANAPATI, minutes: 10, url: yt('ygK0oBR74pM'), note: place('यात सूक्ताची फक्त पहिली ऋचा आहे. ती घनपाठात म्हटली आहे, म्हणजे शब्द पुढे-मागे करून पुन्हा पुन्हा म्हटले आहेत. तिच्यानंतर गणपतीचे आणखी दोन मंत्र येतात.', 'This has only the first verse of the hymn. It is said in ghana-pāṭha, where the words are repeated forwards and backwards. Two more mantras to Gaṇapati follow it.') },
  ],
  'svasti-sukta': [{ who: GURUKULAM, minutes: 3, url: yt('Bh9Es2iHSOw') }],
  'apah-sukta': [
    { who: GURUKULAM, minutes: 3, url: yt('V4Kt5fH6jDo'), note: place('या सूक्तानंतर पाण्याविषयीच्या आणखी काही ऋचा येतात.', 'A few more verses about the waters follow this hymn.') },
  ],
  'pavamana-sukta': [
    { who: place('गणपती वैद्यनाथ शर्मा', 'Ganapathy Vaidhyanatha Sharma'), minutes: 14, url: yt('WzdLUxSm4co'), note: place('हे पुण्याहवाचनाचे पठण आहे. त्यात या सूक्ताबरोबर इतर मंत्रही आहेत.', 'This is the recitation for the puṇyāha-vācana rite. It has other mantras along with this hymn.') },
  ],
  'aghamarshana-sukta': [
    { who: GHANAPATI, minutes: 5, url: yt('aa2LM2tLnlk'), note: place('हा महानारायण उपनिषदातला मोठा पाठ आहे. इथले तीन मंत्र त्यात येतात.', 'This is the longer text from the Mahānārāyaṇa Upaniṣad. It includes the three mantras given here.') },
    { who: NAMBUTIRI, minutes: 60, url: yt('mXfRBZkPL_0'), note: place('यात दहाव्या मंडलातली सूक्ते १४३ ते १९१ आहेत. हे सूक्त त्यात शेवटून दुसरे येते.', 'This has hymns 143 to 191 of Book 10. This hymn is the last but one.') },
  ],
  'sanjnana-sukta': [
    { who: CHALLAKERE, minutes: 2, url: yt('3AK7lKkj_Og') },
    { who: KASHI, minutes: 1, url: spotify('6aMfAEPltsJMauwSB5qqcm') },
  ],
  'mahamrityunjaya-mantra': [{ who: GHANAPATI, minutes: 13, url: yt('Usi1qTqwPgU') }],
  'shri-rudra': [
    { who: GHANAPATI, minutes: 22, url: yt('PbGBn14Q-TU'), note: place('नमक', 'The Namakam') },
    { who: GHANAPATI, minutes: 19, url: yt('44csaJctWG8'), note: place('चमक', 'The Camakam') },
    { who: CHALLAKERE, minutes: 59, url: yt('OQhyYdoKW1k'), note: place('न्यास, नमक आणि चमक', 'The nyāsa, the Namakam and the Camakam') },
  ],
  'shivasankalpa-sukta': [
    { who: place('लखनौच्या वेद विद्यालयाचे विद्यार्थी', 'Students of Ved Vidyalay, Lucknow'), minutes: 18, url: yt('g8CSyT9rs4M'), note: place('यात शुक्ल यजुर्वेदाचा संपूर्ण ३४ वा अध्याय आहे. हे सहा मंत्र त्याच्या सुरुवातीलाच येतात.', 'This has the whole of chapter 34 of the Śukla Yajurveda. These six mantras come at its beginning.') },
  ],
  'shanti-mantra': [
    { who: place('श्री वेदभारती पीठ', 'Sri Veda Bharathi Peetham'), minutes: 22, url: yt('6WBkia7OAkQ'), note: place('हे दशशांतीचे पठण आहे. त्यात इथले काही मंत्र आणि इतर शांतिमंत्र आहेत.', 'This is the recitation of the ten peace mantras (daśa-śānti). It has some of the mantras given here, along with others.') },
  ],
  'bhumi-sukta': [
    { who: SHAUNAKA, minutes: 56, url: yt('qEBijJzQTRI'), note: place('यात संपूर्ण बारावे कांड आहे. हे सूक्त त्यात पहिलेच येते, आणि त्याचे सगळे ६३ मंत्र म्हटले आहेत.', 'This has the whole of Book 12. This hymn is the first in it, with all 63 mantras.') },
  ],
  'prana-sukta': [
    { who: SHAUNAKA, minutes: 65, url: yt('0CV2so5w8lY'), note: place('यात संपूर्ण अकरावे कांड आहे. हे सूक्त ब्रह्मचारिसूक्ताच्या लगेच आधी येते.', 'This has the whole of Book 11. This hymn comes just before the Brahmacārī hymn.') },
  ],
  'kala-sukta': [
    { who: SHAUNAKA, minutes: 84, url: yt('vUjjTuzGOzE'), note: place('यात संपूर्ण एकोणिसावे कांड आहे. त्यात ७२ सूक्ते आहेत, आणि हे ५३ वे आहे.', 'This has the whole of Book 19, which has 72 hymns. This is the 53rd.') },
  ],
  'brahmachari-sukta': [
    { who: SHAUNAKA, minutes: 65, url: yt('0CV2so5w8lY'), note: place('यात संपूर्ण अकरावे कांड आहे. हे सूक्त प्राणसूक्ताच्या लगेच नंतर येते.', 'This has the whole of Book 11. This hymn comes just after the Prāṇa hymn.') },
  ],
};
