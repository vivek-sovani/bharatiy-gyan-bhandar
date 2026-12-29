'use client';

import { distinctDeva } from '@/lib/deva';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import SectionExplorer from './SectionExplorer';
import { GuidedDeeper } from './Guided';
import OneFireFourPriests from './OneFireFourPriests';
import TopicWorld from './TopicWorld';
import type { TopicContexts } from '@/lib/topic-contexts';
import { CornerOrn, Glyph } from './Ornaments';
import { transliterate } from '@/lib/transliterate';
import { useLanguage } from '@/lib/LanguageContext';

type Veda = {
  id: string;
  title: string;
  deva: string;
  epithet: string;
  meta: string[];
  summary: string;
  opening: { deva: string; trans: string; cite: string };
  priests: string;
  strataDetails: Record<string, { title: string; deva?: string; details: string[] }>;
};

const VEDAS_EN: Veda[] = [
  {
    id: 'rig',
    title: 'Ṛgveda',
    deva: 'ऋग्वेद',
    epithet: 'The veda of praise',
    meta: ['1,028 sūktas', '10 maṇḍalas', '10,552 ṛcas'],
    summary: 'The oldest surviving Indic text: a collection of metrical hymns to the devas, passed on by memory with remarkable precision. Its language is older than Pāṇinian Sanskrit; its world is one of fire, dawn, water and the chariot.',
    opening: { deva: 'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।\nहोतारं रत्नधातमम् ॥', trans: 'I praise Agni, household priest of the rite, the divine officiant — the invoker, dispenser of treasures.', cite: 'Ṛgveda · 1.1.1' },
    priests: 'Hotṛ (the recitant)',
    strataDetails: {
      samhita: {
        title: 'Ṛgveda Saṃhitā Recensions (Shakhas)',
        deva: 'ऋग्वेद संहिता - शाखाः',
        details: [
          'Śākala Saṃhitā — The recension of the Ṛgveda taught and recited almost everywhere today, containing 1,028 hymns organized into 10 Maṇḍalas.',
          'Bāṣkala Saṃhitā — A partially surviving recension. It includes additional hymns known as the Valakhilya and Khilani (supplementary scriptures).',
          'Other Historical Shakhas — Āśvalāyana, Śāṅkhāyana and Māṇḍukāyana are also named. Saṃhitā texts of the first two have been published from manuscripts, and their ritual texts survive.'
        ]
      },
      brahmana: {
        title: 'Rigvedic Brāhmaṇas',
        deva: 'ऋग्वेद ब्राह्मणाणि',
        details: [
          'Aitareya Brāhmaṇa — Consists of 40 chapters detailing grand sacrificial ceremonies like the Soma sacrifice and royal consecration (Rājasūya).',
          'Kauṣītaki Brāhmaṇa — Consists of 30 chapters focusing on domestic fire offerings (Agnihotra) and seasonal rituals.'
        ]
      },
      aranyaka: {
        title: 'Rigvedic Āraṇyakas',
        deva: 'ऋग्वेद आरण्यकानि',
        details: [
          'Aitareya Āraṇyaka — Features 5 books discussing the symbolic essence of rituals and meditating on the vital breath (Prāṇa).',
          'Kauṣītaki Āraṇyaka — Details inner contemplation and esoteric correspondences of chants.'
        ]
      },
      upanishad: {
        title: 'Rigvedic Upaniṣads',
        deva: 'ऋग्वेद उपनिषदः',
        details: [
          'Aitareya Upaniṣad — Focuses on the creation of the universe and contains the Mahāvākya "Prajñānaṃ Brahma" (Consciousness is Brahman).',
          'Kauṣītaki Upaniṣad — Explores the path of the soul after death and maps the identity of breath with the conscious self.'
        ]
      }
    }
  },
  {
    id: 'yajur',
    title: 'Yajurveda',
    deva: 'यजुर्वेद',
    epithet: 'The veda of liturgy',
    meta: ['Two recensions', 'Śukla & Kṛṣṇa', 'Prose · verse'],
    summary: 'The handbook of the priest who handles the rite — the mantras arranged in the order of their use, with the prose passages (yajus) that direct the offering. It survives in two principal lines: the white (śukla), where mantra and commentary are kept apart, and the black (kṛṣṇa), where they are interleaved.',
    opening: { deva: 'इषे त्वोर्जे त्वा वायवस्थोपायवस्थ ।', trans: 'For sustenance I take you; for vigour I take you. You are winds; you are those who come near.', cite: 'Vājasaneyi Saṃhitā · 1.1' },
    priests: 'Adhvaryu (the officiant)',
    strataDetails: {
      samhita: {
        title: 'Yajurveda Saṃhitā Recensions (Shakhas)',
        deva: 'यजुर्वेद संहिता - शाखाः',
        details: [
          'Vājasaneyi Mādhyandina Saṃhitā (Śukla) — The most popular recension of White Yajurveda in Northern and Central India, consisting of 40 chapters (Adhyayas) of clean ritual mantras.',
          'Vājasaneyi Kāṇva Saṃhitā (Śukla) — Widely practiced in Southern India, featuring minor textual variations and order changes compared to the Madhyandina recension.',
          'Taittirīya Saṃhitā (Kṛṣṇa) — The most prominent recension of Black Yajurveda, widely chanted in South India. It contains both the sacrificial mantras and the prose ritual instructions interleaved together.',
          'Maitrāyaṇī Saṃhitā (Kṛṣṇa) — Consists of 4 books, preserved primarily in parts of Gujarat and Maharashtra.',
          'Kāṭhaka / Kaṭha Saṃhitā (Kṛṣṇa) — Known from Kashmir, containing detailed sacrificial prose and verse.',
          'Kapiṣṭhala-Kaṭha Saṃhitā (Kṛṣṇa) — A rare and fragmented recension closely related to the Katha branch.'
        ]
      },
      brahmana: {
        title: 'Yajurvedic Brāhmaṇas',
        deva: 'यजुर्वेद ब्राह्मणाणि',
        details: [
          'Śatapatha Brāhmaṇa (Śukla) — The Brāhmaṇa of a Hundred Paths. The longest prose work of the Vedic canon, covering rituals and myths.',
          'Taittirīya Brāhmaṇa (Kṛṣṇa) — Explains domestic rituals and the cosmic significance of sacrificial timings.'
        ]
      },
      aranyaka: {
        title: 'Yajurvedic Āraṇyakas',
        deva: 'यजुर्वेद आरण्यकानि',
        details: [
          'Bṛhadāraṇyaka (Śukla) — Found at the close of the Śatapatha Brāhmaṇa, focusing on the transition to philosophical truth.',
          'Taittirīya Āraṇyaka (Kṛṣṇa) — 10 chapters on internal rituals, including the famous Mahānārāyaṇa portion.'
        ]
      },
      upanishad: {
        title: 'Yajurvedic Upaniṣads',
        deva: 'यजुर्वेद उपनिषदः',
        details: [
          'Bṛhadāraṇyaka Upaniṣad — One of the largest and oldest Upanishads, with dialogues of sage Yājñavalkya on the self.',
          'Īśa Upaniṣad — The final chapter of the Śukla Yajurveda Saṃhitā itself; teaches action without attachment.',
          'Taittirīya Upaniṣad — Outlines the five layers (sheaths) of human personality (Koshas).',
          'Kaṭha Upaniṣad — Depicts the dialogue between Naciketas and Death (Yama) about immortality.'
        ]
      }
    }
  },
  {
    id: 'sama',
    title: 'Sāmaveda',
    deva: 'सामवेद',
    epithet: 'The veda of melody',
    meta: ['1,875 verses', '~95% from Ṛgveda', 'Set to melody'],
    summary: 'Mostly Ṛgvedic verses, set to chant. The songbooks (gāna) mark how each verse is sung, and later writers on music traced the notes of Indian song back to it. Manuals of Vedic recitation name seven notes in its chant.',
    opening: { deva: 'अग्न आ याहि वीतये ।', trans: 'Agni, come for the offering.', cite: 'Sāmaveda · 1.1.1' },
    priests: 'Udgātṛ (the chanter)',
    strataDetails: {
      samhita: {
        title: 'Sāmaveda Saṃhitā Recensions (Shakhas)',
        deva: 'सामवेद संहिता - शाखाः',
        details: [
          'Kauthuma Saṃhitā — The most popular and widely studied recension of the Sāmaveda, prevalent in Gujarat, Maharashtra, and parts of Southern India. It divides chants into Purvarcika and Uttararcika.',
          'Rāṇāyanīya Saṃhitā — Prevalent in Karnataka, Maharashtra, and Odisha. It is textually very close to the Kauthuma branch but differs slightly in chanting style and pronunciation.',
          'Jaiminīya / Talavakāra Saṃhitā — A distinct recension, preserved primarily in Kerala and Tamil Nadu. Its notation and chanting differ significantly from the Kauthuma branch, and many scholars consider them older.'
        ]
      },
      brahmana: {
        title: 'Sāmavedic Brāhmaṇas',
        deva: 'सामवेद ब्राह्मणाणि',
        details: [
          'Pañcaviṃśa Brāhmaṇa — Also called Tāṇḍya, containing 25 books focusing on choral rites and purification ceremonies.',
          'Ṣaḍviṃśa Brāhmaṇa — Details extra rituals and rites of appeasement for unfavorable omens.',
          'Jaiminīya Brāhmaṇa — A vast collection of legends and instructions on chants.'
        ]
      },
      aranyaka: {
        title: 'Sāmavedic Āraṇyakas',
        deva: 'सामवेद आरण्यकानि',
        details: [
          'Opening of the Chāndogya Upaniṣad (there is no separate Āraṇyaka): teaches meditation on the sacred syllable Om (Pranava).',
          'Talavakāra Āraṇyaka (or Jaiminīya Upaniṣad Brāhmaṇa) — Explores sound, breath, and the cosmos.'
        ]
      },
      upanishad: {
        title: 'Sāmavedic Upaniṣads',
        deva: 'सामवेद उपनिषदः',
        details: [
          'Chāndogya Upaniṣad — One of the oldest and most extensive Upanishads, containing the Mahāvākya "Tat Tvam Asi" (That thou art).',
          'Kena Upaniṣad — Investigates the supreme power behind the mind and senses: "By whom willed does the mind fly?"'
        ]
      }
    }
  },
  {
    id: 'atharva',
    title: 'Atharvaveda',
    deva: 'अथर्ववेद',
    epithet: 'The veda of the householder',
    meta: ['730 hymns', '20 kāṇḍas', 'Domestic · medical'],
    summary: 'Long the most contested of the four, the “fourth Veda” was accepted later than the others. It holds some of the earliest Indic charms for healing, protection and home life, along with hymns on the earth, time and breath. Later āyurvedic authors claimed a special link with it.',
    opening: { deva: 'ये त्रिषप्ताः परियन्ति विश्वा रूपाणि बिभ्रतः ।', trans: 'They who, three-times-seven, encompass all forms — may the lord of speech place their powers in me today.', cite: 'Atharvaveda · 1.1.1' },
    priests: 'Brahman (the overseer)',
    strataDetails: {
      samhita: {
        title: 'Atharvaveda Saṃhitā Recensions (Shakhas)',
        deva: 'अथर्ववेद संहिता - शाखाः',
        details: [
          'Śaunakīya Saṃhitā — The standard, most popular, and fully preserved recension of the Atharvaveda, comprising 20 books (kāṇḍas) containing 730 hymns.',
          'Paippalāda Saṃhitā — An older recension containing different arrangements and additional hymns. It was rediscovered in Kashmir and is actively preserved in Odisha.'
        ]
      },
      brahmana: {
        title: 'Atharvavedic Brāhmaṇa',
        deva: 'अथर्ववेद ब्राह्मणम्',
        details: [
          'Gopatha Brāhmaṇa — The only surviving Brāhmaṇa of the Atharvaveda. It details the duties of the supervising Brahman priest.'
        ]
      },
      aranyaka: {
        title: 'Atharvavedic Āraṇyaka',
        deva: 'अथर्ववेद आरण्यकम्',
        details: [
          'None — The Atharvaveda has no surviving independent Āraṇyaka text. Its transition from ritual directly to philosophy is preserved in the Gopatha Brāhmaṇa.'
        ]
      },
      upanishad: {
        title: 'Atharvavedic Upaniṣads',
        deva: 'अथर्ववेद उपनिषदः',
        details: [
          'Muṇḍaka Upaniṣad — Distinguishes higher from lower knowledge and contains the motto "Satyameva Jayate" (Truth alone triumphs).',
          'Māṇḍūkya Upaniṣad — Shortest major Upanishad (12 passages); maps out the four states of consciousness (waking, dreaming, sleeping, Turīya).',
          'Praśna Upaniṣad — Six questions asked by seekers about creation, breath, and the cosmic self.'
        ]
      }
    }
  },
];

const VEDAS_MR: Veda[] = [
  {
    id: 'rig',
    title: 'ऋग्वेद',
    deva: 'ऋग्वेद',
    epithet: 'स्तुतीचा वेद',
    meta: ['१,०२८ सूक्ते', '१० मंडळे', '१०,५५२ ऋचा'],
    summary: 'हा भारतातील सर्वांत जुना उपलब्ध ग्रंथ आहे. देवतांची स्तुती करणारी ही सूक्ते पिढ्यान्‌पिढ्या तोंडपाठ करून अचूक जपली गेली. याची भाषा पाणिनींच्या संस्कृतपेक्षा जुनी आहे. अग्नी, उषा, पाणी आणि रथ यांची वर्णने त्यात वारंवार येतात.',
    opening: { deva: 'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।\nहोतारं रत्नधातमम् ॥', trans: 'मी अग्नीची स्तुती करतो. तो यज्ञाचा पुरोहित आहे, देव आहे आणि ऋत्विज आहे. तोच देवांना बोलावतो आणि उत्तम धन देतो.', cite: 'ऋग्वेद · १.१.१' },
    priests: 'होता (मंत्र पठण करणारा)',
    strataDetails: {
      samhita: {
        title: 'ऋग्वेद संहितेच्या शाखा',
        deva: 'ऋग्वेद संहिता - शाखाः',
        details: [
          'शाकल संहिता: आज जवळजवळ सर्वत्र ऋग्वेदाची हीच शाखा शिकवतात. तिच्या १० मंडळांत १,०२८ सूक्ते आहेत.',
          'बाष्कल संहिता: ही शाखा अंशतः उपलब्ध आहे. तिच्यात खिलसूक्ते, म्हणजे पुरवणीची सूक्तेही होती.',
          'इतर शाखा: आश्वलायन, शांखायन आणि मांडूकायन या शाखांचीही नावे मिळतात. पहिल्या दोन शाखांच्या संहिता हस्तलिखितांवरून छापल्या आहेत, आणि त्यांचे विधिग्रंथही उपलब्ध आहेत.'
        ]
      },
      brahmana: {
        title: 'ऋग्वेदातील ब्राह्मण ग्रंथ',
        deva: 'ऋग्वेद ब्राह्मणाणि',
        details: [
          'ऐतरेय ब्राह्मण: याचे ४० अध्याय आहेत. सोमयज्ञ आणि राजाचा राजसूय अभिषेक यांचे त्यात सविस्तर वर्णन आहे.',
          'कौषीतकी ब्राह्मण: याचे ३० अध्याय आहेत. रोजचे अग्निहोत्र आणि ऋतूंप्रमाणे होणारे यज्ञ यांची माहिती त्यात मिळते.'
        ]
      },
      aranyaka: {
        title: 'ऋग्वेदातील आरण्यक ग्रंथ',
        deva: 'ऋग्वेद आरण्यकानि',
        details: [
          'ऐतरेय आरण्यक: याचे ५ भाग आहेत. विधींमागचा अर्थ आणि प्राणाचे महत्त्व त्यात सांगितले आहे.',
          'कौषीतकी आरण्यक: याचे १५ अध्याय आहेत. मनातल्या मनात करायच्या यज्ञाविषयी ते सांगते.'
        ]
      },
      upanishad: {
        title: 'ऋग्वेदातील उपनिषदे',
        deva: 'ऋग्वेद उपनिषदः',
        details: [
          'ऐतरेय उपनिषद: विश्व कसे निर्माण झाले, हे यात सांगितले आहे. ‘प्रज्ञानं ब्रह्म’ (जाणीव हेच ब्रह्म) हे महावाक्य यातच आहे.',
          'कौषीतकी उपनिषद: मृत्यूनंतर आत्मा कुठे जातो आणि प्राणाचा जाणिवेशी काय संबंध आहे, याची चर्चा यात आहे.'
        ]
      }
    }
  },
  {
    id: 'yajur',
    title: 'यजुर्वेद',
    deva: 'यजुर्वेद',
    epithet: 'यज्ञविधींचा वेद',
    meta: ['दोन परंपरा', 'शुक्ल आणि कृष्ण', 'गद्य आणि पद्य'],
    summary: 'यज्ञात प्रत्यक्ष काम करणाऱ्या पुरोहितासाठी हा वेद आहे. विधी ज्या क्रमाने होतात, त्याच क्रमाने मंत्र दिले आहेत. शुक्ल यजुर्वेदात मंत्र आणि त्यांचे स्पष्टीकरण वेगळे ठेवले आहे. कृष्ण यजुर्वेदात ते एकमेकांत मिसळलेले आहे.',
    opening: { deva: 'इषे त्वोर्जे त्वा वायवस्थोपायवस्थ ।', trans: 'मी तुला अन्नासाठी घेतो, मी तुला बळासाठी घेतो. तुम्ही वारे आहात, तुम्ही जवळ येणारे आहात.', cite: 'वाजसनेयी संहिता · १.१' },
    priests: 'अध्वर्यू (विधी करणारा पुरोहित)',
    strataDetails: {
      samhita: {
        title: 'यजुर्वेद संहितेच्या शाखा',
        deva: 'यजुर्वेद संहिता - शाखाः',
        details: [
          'वाजसनेयी माध्यंदिन संहिता (शुक्ल): उत्तर आणि मध्य भारतात ही शाखा सर्वाधिक प्रचलित आहे. तिचे ४० अध्याय आहेत.',
          'वाजसनेयी काण्व संहिता (शुक्ल): ही शाखा मुख्यतः दक्षिण भारतात म्हटली जाते.',
          'तैत्तिरीय संहिता (कृष्ण): दक्षिण भारतात ही शाखा मोठ्या प्रमाणावर शिकतात. तिच्यात मंत्र आणि गद्य स्पष्टीकरण एकत्र आहे.',
          'मैत्रायणी संहिता (कृष्ण): या संहितेचे ४ भाग आहेत. गुजरात आणि महाराष्ट्राच्या काही भागांत ती जपली गेली आहे.',
          'काठक / कठ संहिता (कृष्ण): ही शाखा काश्मीरमध्ये प्रचलित होती. यज्ञाविषयीचे गद्य आणि मंत्र तिच्यात सविस्तर आहेत.',
          'कपिष्ठल-कठ संहिता (कृष्ण): ही शाखा दुर्मिळ आहे. तिचे काही भागच उपलब्ध आहेत.'
        ]
      },
      brahmana: {
        title: 'यजुर्वेदातील ब्राह्मण ग्रंथ',
        deva: 'यजुर्वेद ब्राह्मणाणि',
        details: [
          'शतपथ ब्राह्मण (शुक्ल): हा १०० अध्यायांचा सर्वांत मोठा ब्राह्मण ग्रंथ आहे. यज्ञविधी आणि अनेक जुन्या कथा त्यात आहेत.',
          'तैत्तिरीय ब्राह्मण (कृष्ण): यज्ञविधी आणि त्यांसाठी योग्य वेळ कशी ठरवावी, हे यात सांगितले आहे.'
        ]
      },
      aranyaka: {
        title: 'यजुर्वेदातील आरण्यक ग्रंथ',
        deva: 'यजुर्वेद आरण्यकानि',
        details: [
          'बृहदारण्यक (शुक्ल): हा शतपथ ब्राह्मणाचा शेवटचा भाग आहे. तो विधीकडून ज्ञानाकडे वळतो.',
          'तैत्तिरीय आरण्यक (कृष्ण): याचे १० भाग आहेत. त्यातला शेवटचा भाग म्हणजे महानारायण उपनिषद.'
        ]
      },
      upanishad: {
        title: 'यजुर्वेदातील उपनिषदे',
        deva: 'यजुर्वेद उपनिषदः',
        details: [
          'बृहदारण्यक उपनिषद: हे सर्वांत मोठ्या आणि जुन्या उपनिषदांपैकी एक आहे. याज्ञवल्क्यांचे आत्म्याविषयीचे संवाद यात आहेत.',
          'ईश उपनिषद: हा यजुर्वेद संहितेचाच चाळिसावा, म्हणजे शेवटचा अध्याय आहे. फळाची आसक्ती न ठेवता कर्म करावे, असे तो सांगतो.',
          'तैत्तिरीय उपनिषद: माणसाच्या अस्तित्वाचे पाच थर, म्हणजे पंचकोश, यात सांगितले आहेत. शिक्षण संपवणाऱ्या शिष्याला गुरूंनी केलेला उपदेशही यात आहे.',
          'कठ उपनिषद: नचिकेत आणि यम यांचा मृत्यूविषयीचा प्रसिद्ध संवाद यात आहे.'
        ]
      }
    }
  },
  {
    id: 'sama',
    title: 'सामवेद',
    deva: 'सामवेद',
    epithet: 'संगीताचा वेद',
    meta: ['१,८७५ मंत्र', 'सुमारे ९५% ऋग्वेदातून', 'गाण्यासाठी बांधलेले'],
    summary: 'या वेदातील बहुतेक ऋचा ऋग्वेदातल्या आहेत, पण इथे त्या गाण्यासाठी बांधल्या आहेत. कोणती ऋचा कशी गायची, हे गानग्रंथांत दिले आहे. भारतीय संगीताचे स्वर सामगानातून आले, असे परंपरा मानते.',
    opening: { deva: 'अग्न आ याहि वीतये ।', trans: 'हे अग्नी, हवी स्वीकारण्यासाठी ये.', cite: 'सामवेद · १.१.१' },
    priests: 'उद्गाता (गायन करणारा पुरोहित)',
    strataDetails: {
      samhita: {
        title: 'सामवेद संहितेच्या शाखा',
        deva: 'सामवेद संहिता - शाखाः',
        details: [
          'कौथुम संहिता: ही सामवेदाची सर्वाधिक प्रचलित शाखा आहे. गुजरात, महाराष्ट्र आणि दक्षिण भारतात ती गातात. तिचे पूर्वार्चिक आणि उत्तरार्चिक असे दोन भाग आहेत.',
          'राणायनीय संहिता: ही शाखा कर्नाटक, महाराष्ट्र आणि ओडिशात आढळते. ती कौथुम शाखेसारखीच आहे, पण गाण्याच्या पद्धतीत आणि उच्चारात थोडा फरक आहे.',
          'जैमिनीय / तलवकार संहिता: ही शाखा केरळ आणि तमिळनाडूत जपली गेली आहे. तिची गाण्याची पद्धत वेगळी आहे, आणि अनेक अभ्यासक ती अधिक जुनी मानतात.'
        ]
      },
      brahmana: {
        title: 'सामवेदातील ब्राह्मण ग्रंथ',
        deva: 'सामवेद ब्राह्मणाणि',
        details: [
          'पंचविंश ब्राह्मण (तांड्य): याचे २५ अध्याय आहेत. सामगानाचे विधी आणि शुद्धीचे विधी त्यात दिले आहेत.',
          'षड्विंश ब्राह्मण: काही जादा यज्ञ आणि अपशकुनांसाठी करायचे शांतिविधी यात आहेत.',
          'जैमिनीय ब्राह्मण: ऋषींच्या अनेक कथा आणि सामगानाविषयीची माहिती यात एकत्र मिळते.'
        ]
      },
      aranyaka: {
        title: 'सामवेदातील आरण्यक ग्रंथ',
        deva: 'सामवेद आरण्यकानि',
        details: [
          'छान्दोग्य उपनिषदाचा सुरुवातीचा भाग (वेगळे आरण्यक नाही): ॐ या अक्षराचे ध्यान कसे करावे, हे यात सांगितले आहे.',
          'तलवकार आरण्यक: नाद, श्वास आणि विश्व यांचा एकमेकांशी असलेला संबंध यात सांगितला आहे.'
        ]
      },
      upanishad: {
        title: 'सामवेदातील उपनिषदे',
        deva: 'सामवेद उपनिषदः',
        details: [
          'छान्दोग्य उपनिषद: हे सर्वांत जुन्या उपनिषदांपैकी एक आहे. ‘तत्त्वमसि’ (ते तूच आहेस) हे महावाक्य यातच येते.',
          'केनोपनिषद: मन आणि इंद्रिये कोणाच्या शक्तीने चालतात, हा प्रश्न यात विचारला आहे.'
        ]
      }
    }
  },
  {
    id: 'atharva',
    title: 'अथर्ववेद',
    deva: 'अथर्ववेद',
    epithet: 'गृहस्थाचा वेद',
    meta: ['७३० सूक्ते', '२० कांडे', 'घर आणि आरोग्य'],
    summary: 'घर, आरोग्य आणि संरक्षण यांसाठीचे अनेक मंत्र या वेदात आहेत. पृथ्वी, काळ आणि प्राण यांच्यावरची सूक्तेही आहेत. वेदांमध्ये त्याला इतर तीन वेदांनंतर स्थान मिळाले. पुढे आयुर्वेदाच्या ग्रंथकारांनी आपले नाते याच वेदाशी जोडले.',
    opening: { deva: 'ये त्रिषप्ताः परियन्ति विश्वा रूपाणि बिभ्रतः ।', trans: 'एकवीस शक्ती सगळी रूपे धारण करून सर्वत्र फिरतात. वाणीच्या देवाने त्यांचे बळ आज माझ्यात ठेवावे.', cite: 'अथर्ववेद · १.१.१' },
    priests: 'ब्रह्मा (यज्ञावर देखरेख करणारा)',
    strataDetails: {
      samhita: {
        title: 'अथर्ववेद संहितेच्या शाखा',
        deva: 'अथर्ववेद संहिता - शाखाः',
        details: [
          'शौनकीय संहिता: ही अथर्ववेदाची सर्वाधिक प्रचलित शाखा आहे. तिच्या २० कांडांत ७३० सूक्ते आहेत.',
          'पैप्पलाद संहिता: अनेक अभ्यासक ही शाखा अधिक जुनी मानतात. तिचे एक हस्तलिखित काश्मीरमध्ये सापडले. ओडिशात ही परंपरा आजही जपली जाते.'
        ]
      },
      brahmana: {
        title: 'अथर्ववेदातील ब्राह्मण ग्रंथ',
        deva: 'अथर्ववेद ब्राह्मणम्',
        details: [
          'गोपथ ब्राह्मण: अथर्ववेदाचा हा एकच ब्राह्मण ग्रंथ उपलब्ध आहे. यज्ञावर देखरेख करणाऱ्या ब्रह्मा या पुरोहिताचे काम त्यात सांगितले आहे.'
        ]
      },
      aranyaka: {
        title: 'अथर्ववेदातील आरण्यक ग्रंथ',
        deva: 'अथर्ववेद आरण्यकम्',
        details: [
          'अथर्ववेदाचा स्वतंत्र आरण्यक ग्रंथ उपलब्ध नाही. गोपथ ब्राह्मणानंतर थेट उपनिषदे येतात.'
        ]
      },
      upanishad: {
        title: 'अथर्ववेदातील उपनिषदे',
        deva: 'अथर्ववेद उपनिषदः',
        details: [
          'मुंडक उपनिषद: परा आणि अपरा, म्हणजे श्रेष्ठ आणि सामान्य विद्येतला फरक यात सांगितला आहे. ‘सत्यमेव जयते’ हे भारताचे बोधवाक्य यातूनच घेतले आहे.',
          'मांडूक्य उपनिषद: यात फक्त १२ मंत्र आहेत. जागेपण, स्वप्न, गाढ झोप आणि तुरीय या चार अवस्था ते समजावते.',
          'प्रश्न उपनिषद: सहा जिज्ञासूंनी पिप्पलाद ऋषींना सृष्टी, प्राण आणि आत्मा यांविषयी विचारलेले सहा प्रश्न यात आहेत.'
        ]
      }
    }
  },
];

interface Shakha {
  name: string;
  deva: string;
  category?: string;
  categoryDeva?: string;
  status: string;
  statusDeva: string;
  structure: string;
  structureDeva: string;
  region: string;
  regionDeva: string;
  desc: string;
  descDeva: string;
}

interface KeySukta {
  page?: string;
  name: string;
  nameDeva: string;
  citation: string;
  citationDeva: string;
  summary: string;
  summaryDeva: string;
  detail?: string;
  detailDeva?: string;
  verse?: {
    deva: string;
    trans: string;
    cite: string;
  };
}

const SHAKHAS_DATA: Record<string, Shakha[]> = {
  rig: [
    {
      name: 'Śākala Saṃhitā',
      deva: 'शाकल संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '10 Maṇḍalas, 1,028 Sūktas, 10,552 verses',
      structureDeva: '१० मंडळे, १,०२८ सूक्ते, १०,५५२ ऋचा',
      region: 'Prevalent throughout India',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The standard, widely chanted recension of the Rigveda. Features the unique oral preservation with exact pitch accents (Udātta, Anudātta, Svarita).',
      descDeva: 'आज ऋग्वेदाची हीच शाखा जवळजवळ सर्वत्र शिकतात आणि म्हणतात. उदात्त, अनुदात्त आणि स्वरित हे स्वर सांभाळून ती तोंडपाठ जपली गेली आहे.'
    },
    {
      name: 'Bāṣkala Saṃhitā',
      deva: 'बाष्कल संहिता',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: '10 Maṇḍalas, 1,025 Sūktas, includes Khilani/Valakhilya',
      structureDeva: '१० मंडळे, १,०२५ सूक्ते, शिवाय खिलसूक्ते',
      region: 'Historically North & West India',
      regionDeva: 'पूर्वी उत्तर व पश्चिम भारतात',
      desc: 'Preserves 8 additional hymns (Vālakhilya) and other supplementary texts. Closely related to the Shakala tradition but with small textual differences.',
      descDeva: 'ही शाखा शाकल शाखेसारखीच आहे, पण शब्दांत थोडा फरक आहे. तिच्यात ८ वालखिल्य सूक्ते आणि खिले, म्हणजे पुरवणीची सूक्ते जास्त आहेत. तिचा काही भागच आज टिकून आहे.'
    },
    {
      name: 'Āśvalāyana Saṃhitā',
      deva: 'आश्वलायन संहिता',
      status: 'Rare Saṃhitā (Ritual texts extant)',
      statusDeva: 'दुर्मिळ संहिता (विधिग्रंथ उपलब्ध)',
      structure: 'Shrauta & Grihya Sutras survive; Saṃhitā published from manuscripts',
      structureDeva: 'श्रौतसूत्र आणि गृह्यसूत्र उपलब्ध, संहिता हस्तलिखितांवरून प्रकाशित',
      region: 'Historically popular in Maharashtra & South India',
      regionDeva: 'पूर्वी महाराष्ट्र व दक्षिण भारतात',
      desc: 'The Samhita is no longer recited as a separate branch, though an edition from manuscripts appeared in 2009. The Shrauta and Grihya Sutras of Ashvalayana, traditionally a disciple of Shaunaka, remain a main authority for Rigvedic rites in many parts of India.',
      descDeva: 'या शाखेची संहिता आता वेगळी म्हटली जात नाही, पण २००९ मध्ये ती हस्तलिखितांवरून प्रकाशित झाली. आश्वलायन हे शौनकांचे शिष्य होते, असे परंपरा सांगते. महाराष्ट्रातले अनेक ऋग्वेदी विधी त्यांच्या सूत्रांप्रमाणे होतात.'
    },
    {
      name: 'Śāṅkhāyana / Kauṣītaki',
      deva: 'शाङ्खायन / कौषीतकी',
      status: 'Rare Saṃhitā (Brahmana & Upanishad extant)',
      statusDeva: 'दुर्मिळ संहिता (ब्राह्मण व उपनिषद उपलब्ध)',
      structure: 'Shrauta/Grihya Sutras, Brahmana, Aranyaka, and Upanishad survive',
      structureDeva: 'ब्राह्मण, आरण्यक, उपनिषद आणि सूत्रे उपलब्ध',
      region: 'Historically Gujarat & Rajasthan',
      regionDeva: 'पूर्वी गुजरात व राजस्थानात',
      desc: 'Its Saṃhitā is rare and has been published from manuscripts. Its Brahmana, Aranyaka, and Upanishad are fully preserved and form an important lineage of Rigvedic ritual and thought.',
      descDeva: 'या शाखेची संहिता दुर्मिळ आहे, आणि ती हस्तलिखितांवरून प्रकाशित झाली आहे. कौषीतकी ब्राह्मण, आरण्यक, उपनिषद आणि शांखायन सूत्रे मात्र पूर्ण उपलब्ध आहेत.'
    },
    {
      name: 'Māṇḍukāyana',
      deva: 'माण्डूकायन',
      status: 'Lost',
      statusDeva: 'पूर्णपणे लुप्त',
      structure: 'None surviving',
      structureDeva: 'एकही ग्रंथ उपलब्ध नाही',
      region: 'Region uncertain',
      regionDeva: 'प्रदेश निश्चित माहीत नाही',
      desc: 'Named in the Caraṇavyūha as one of the five branches of the Rigveda, but no text or oral tradition survives today.',
      descDeva: 'चरणव्यूह या जुन्या ग्रंथात ऋग्वेदाच्या पाच शाखांमध्ये हिचे नाव येते. आज मात्र तिचा ग्रंथही उपलब्ध नाही आणि पठणाची परंपराही उरलेली नाही.'
    }
  ],
  yajur: [
    {
      name: 'Vājasaneyi Mādhyandina',
      deva: 'वाजसनेयी माध्यन्दिन',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '40 Adhyāyas (chapters), 1,975 Kandikās (verses)',
      structureDeva: '४० अध्याय, १,९७५ कंडिका (मंत्रगट)',
      region: 'Dominant in North and Central India',
      regionDeva: 'उत्तर व मध्य भारत',
      desc: 'Traditionally traced to Yajnavalkya (Vajasaneya) and his pupil Madhyandina. It is the most popular Shukla Yajurveda recension, recited with a distinctive pronunciation where ‘ya’ becomes ‘ja’ and ‘ṣa’ becomes ‘kha’ in specific contexts.',
      descDeva: 'याज्ञवल्क्यांना हे मंत्र सूर्याकडून मिळाले, असे परंपरा सांगते. उत्तर आणि मध्य भारतात ही शाखा सर्वाधिक प्रचलित आहे. काही ठिकाणी ‘य’चा उच्चार ‘ज’ आणि ‘ष’चा उच्चार ‘ख’ करतात, ही तिची खूण आहे.'
    },
    {
      name: 'Vājasaneyi Kāṇva',
      deva: 'वाजसनेयी काण्व',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '40 Adhyāyas, 328 Anuvākas, 2,086 verses',
      structureDeva: '४० अध्याय, ३२८ अनुवाक, २,०८६ मंत्र',
      region: 'Popular in South India, Maharashtra, and Odisha',
      regionDeva: 'दक्षिण भारत, महाराष्ट्र व ओडिशा',
      desc: 'Prevalent in South India. It is textually very close to Madhyandina but features minor word order variations and contains 111 additional verses. It serves as the basis for the Kanva Shatapatha Brahmana.',
      descDeva: 'ही शाखा कण्व ऋषींच्या परंपरेतली मानतात. ती दक्षिण भारत, महाराष्ट्र आणि ओडिशात प्रचलित आहे. तिचा पाठ माध्यंदिन शाखेच्या अगदी जवळचा आहे, पण तिच्यात १११ मंत्र जास्त आहेत.'
    },
    {
      name: 'Taittirīya Saṃhitā',
      deva: 'तैत्तिरीय संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '7 Kāṇḍas, 44 Prapāṭhakas, 651 Anuvākas',
      structureDeva: '७ कांडे, ४४ प्रपाठक, ६५१ अनुवाक',
      region: 'Dominant across South India',
      regionDeva: 'संपूर्ण दक्षिण भारत',
      desc: 'Named after sage Tittiri. The most widely chanted and preserved Black Yajurveda school, containing both mantras and prose commentary integrated together. Famous for its beautiful, resonant chanting flow.',
      descDeva: 'ही शाखा तित्तिरी ऋषींच्या परंपरेतली मानतात. कृष्ण यजुर्वेदाची हीच शाखा सर्वाधिक म्हटली जाते, विशेषतः दक्षिण भारतात. तिच्यात मंत्र आणि गद्य स्पष्टीकरण एकमेकांत गुंफलेले आहे.'
    },
    {
      name: 'Maitrāyaṇī Saṃhitā',
      deva: 'मैत्रायणी संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '4 Kāṇḍas, 54 Prapāṭhakas, 3,144 mantras',
      structureDeva: '४ कांडे, ५४ प्रपाठक, ३,१४४ मंत्र',
      region: 'Preserved in Western Maharashtra and Gujarat',
      regionDeva: 'पश्चिम महाराष्ट्र व गुजरात',
      desc: 'Traditionally linked with sage Maitri. It preserves archaic linguistic features and unique ritual details. A small number of families in Maharashtra and Gujarat, including around Nashik and Nandurbar, have kept up its oral chanting.',
      descDeva: 'ही कृष्ण यजुर्वेदाची जुनी शाखा आहे. तिच्यात भाषेची जुनी रूपे आणि काही वेगळे विधी टिकून आहेत. नाशिक, नंदुरबार आणि गुजरातमधल्या मोजक्या घराण्यांनी तिचे पठण जपले आहे.'
    },
    {
      name: 'Kāṭhaka / Kaṭha Saṃhitā',
      deva: 'काठक / कठ संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant (from manuscripts)',
      statusDeva: 'पूर्णपणे उपलब्ध (हस्तलिखितांवरून)',
      structure: '5 Granthas (divisions), detailed sacrificial rules',
      structureDeva: '५ मुख्य भाग',
      region: 'Historically Kashmir and Himachal Pradesh',
      regionDeva: 'पूर्वी काश्मीर व हिमाचल प्रदेशात',
      desc: 'Attributed to sage Kaṭha, traditionally a disciple of Vaisampayana. Contains rich prose and verse on the sacrifice. The printed text rests on a small number of manuscripts, chiefly from Kashmir.',
      descDeva: 'वैशंपायनांचे शिष्य कठ यांनी ही शाखा सुरू केली, असे परंपरा सांगते. पूर्वी ती काश्मीरमध्ये प्रचलित होती. यज्ञविधींची गद्य आणि पद्य माहिती तिच्यात सविस्तर आहे. आजचा छापील पाठ मोजक्या हस्तलिखितांवरून तयार झाला आहे.'
    },
    {
      name: 'Kapiṣṭhala-Kaṭha Saṃhitā',
      deva: 'कपिष्ठल-कठ संहिता',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fragmentary / Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: 'Originally 48 chapters in 8 parts; only some survive',
      structureDeva: 'मुळात ४८ अध्याय, त्यांतले काहीच उपलब्ध',
      region: 'Historically Punjab and Northwest India',
      regionDeva: 'पूर्वी पंजाब व वायव्य भारतात',
      desc: 'Named after sage Kapisthala. Closely related to the Katha recension, it survives only in fragmented manuscripts containing partial chapters of the Samhita.',
      descDeva: 'ही शाखा कपिष्ठल ऋषींच्या परंपरेतली मानतात. ती कठ शाखेच्या अगदी जवळची आहे. तिचे काही अध्याय हस्तलिखितांमुळे टिकले, पण पठणाची परंपरा आता उरलेली नाही.'
    }
  ],
  sama: [
    {
      name: 'Kauthuma Saṃhitā',
      deva: 'कौथुम संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '1,875 verses divided into Purvarcika & Uttararcika',
      structureDeva: '१,८७५ मंत्र, पूर्वार्चिक व उत्तरार्चिक विभाग',
      region: 'Prevalent in Gujarat, Maharashtra, and Tamil Nadu',
      regionDeva: 'गुजरात, महाराष्ट्र व तमिळनाडू',
      desc: 'The standard and most popular recension of Samaveda. It divides the chants into two parts (preliminary and main sections) and forms the basis of most modern Samavedic studies and performances.',
      descDeva: 'सामवेदाची हीच शाखा सर्वाधिक शिकली आणि गायली जाते. ऋचा कोणत्या स्वरात म्हणायची, हे दाखवण्यासाठी अक्षरांवर अंक लिहिलेले असतात.'
    },
    {
      name: 'Rāṇāyanīya Saṃhitā',
      deva: 'राणायनीय संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '1,875 verses, textually identical to Kauthuma',
      structureDeva: '१,८७५ मंत्र, पाठ कौथुम शाखेसारखाच',
      region: 'Karnataka, Gokarna, and Odisha',
      regionDeva: 'कर्नाटक, गोकर्ण व ओडिशा',
      desc: 'Prevalent in Karnataka and Odisha. Its text is practically the same as that of the Kauthuma branch, but the style of chanting and some points of pronunciation differ.',
      descDeva: 'ही परंपरा कर्नाटकात गोकर्णच्या परिसरात आणि ओडिशात आढळते. तिचा पाठ कौथुम शाखेसारखाच आहे, पण गाण्याची पद्धत आणि काही उच्चार वेगळे आहेत.'
    },
    {
      name: 'Jaiminīya / Talavakāra',
      deva: 'जैमिनीय / तलवकार संहिता',
      status: 'Fully Extant (Rare)',
      statusDeva: 'दुर्मिळ पण उपलब्ध',
      structure: 'Textually distinct, features Jaiminiya Brahmana & Upanishad',
      structureDeva: 'वेगळा पाठ, स्वतःचे ब्राह्मण आणि उपनिषद',
      region: 'Preserved in Kerala and Tamil Nadu',
      regionDeva: 'केरळ व तमिळनाडू',
      desc: 'A distinct lineage with its own notation and a different set of chants from the Kauthuma. Many scholars consider its style older. Kept alive by a handful of families in Kerala and Tamil Nadu.',
      descDeva: 'या शाखेची गाण्याची पद्धत आणि स्वरलेखन कौथुम शाखेपेक्षा वेगळे आहे. अनेक अभ्यासक ही पद्धत अधिक जुनी मानतात. केरळ आणि तमिळनाडूतल्या मोजक्या घराण्यांनी ती जपली आहे.'
    }
  ],
  atharva: [
    {
      name: 'Śaunakīya Saṃhitā',
      deva: 'शौनकीय संहिता',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '20 Kāṇḍas (books), 730 Sūktas, 5,977 verses',
      structureDeva: '२० कांडे, ७३० सूक्ते, ५,९७७ मंत्र',
      region: 'Prevalent throughout India',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The standard, widely studied recension of the Atharvaveda. It contains domestic rites, healing formulas, hymns to the earth (Bhumi Sukta), and political-social prayers.',
      descDeva: 'अथर्ववेदाचा अभ्यास मुख्यतः याच शाखेवरून होतो. घरगुती विधी, आजारांवरचे मंत्र, राजा आणि समाजासाठी प्रार्थना, आणि प्रसिद्ध भूमिसूक्त तिच्यात आहे.'
    },
    {
      name: 'Paippalāda Saṃhitā',
      deva: 'पैप्पलाद संहिता',
      status: 'Fully Extant / Revived',
      statusDeva: 'पूर्णपणे उपलब्ध, परंपरा जिवंत',
      structure: '20 Kāṇḍas, distinct hymn arrangement',
      structureDeva: '२० कांडे, सूक्तांचा वेगळा क्रम',
      region: 'Preserved in Odisha and Jharkhand',
      regionDeva: 'ओडिशा व झारखंड',
      desc: 'A recension many scholars consider older, historically known in Kashmir, where a manuscript was found in the 19th century. In the 20th century more manuscripts, and a living community, became known in Odisha. It contains additional hymns and alternate readings.',
      descDeva: 'अनेक अभ्यासक ही शाखा शौनकीय शाखेपेक्षा जुनी मानतात. १९ व्या शतकात काश्मीरमध्ये शारदा लिपीतले तिचे एक हस्तलिखित सापडले. ओडिशात तिची आणखी हस्तलिखिते मिळाली, आणि तिथे ही परंपरा आजही जपली जाते.'
    },
    {
      name: 'Other Historical / Lost Shakhas',
      deva: 'इतर लुप्त शाखा',
      status: 'Lost',
      statusDeva: 'लुप्त',
      structure: 'Pippalāda and Śaunakīya are the only survivors of the traditional 9',
      structureDeva: 'परंपरेतल्या ९ शाखांपैकी २ शिल्लक',
      region: 'Region uncertain',
      regionDeva: 'प्रदेश निश्चित माहीत नाही',
      desc: 'The Caraṇavyūha mentions seven other branches: Tauda, Mauda, Jājala, Jalada, Brahmavada, Devadarśa, and Cāraṇavaidyā. They are lost, with only references surviving in ancient commentaries.',
      descDeva: 'चरणव्यूह या ग्रंथात अथर्ववेदाच्या ९ शाखा सांगितल्या आहेत. त्यांपैकी तौद, मौद, जाजल, जलद, ब्रह्मवद, देवदर्श आणि चारणवैद्य या सात शाखा आता लुप्त झाल्या आहेत. जुन्या भाष्यांत त्यांचे फक्त उल्लेख मिळतात.'
    }
  ]
};

const SUKTAS_DATA: Record<string, KeySukta[]> = {
  rig: [
    {
      name: 'Puruṣa Sūkta',
      nameDeva: 'पुरुषसूक्त',
      page: 'purusha-sukta',
      citation: 'RV 10.90',
      citationDeva: 'ऋग्वेद १०.९०',
      summary: 'A famous hymn on the cosmic being (Purusha), picturing the world and human society as coming from his body.',
      summaryDeva: 'हजार डोकी आणि हजार डोळे असलेल्या विराट पुरुषाचे हे वर्णन आहे. त्याच्या यज्ञातून सगळी सृष्टी निर्माण झाली, असे हे सूक्त सांगते.',
      detail: 'Found near the close of the tenth Maṇḍala, it portrays the Puruṣa as a thousand-headed cosmic being whom the gods offer in a primordial sacrifice. From his body arise the sun and moon, the sky and earth, and the four varṇas; from the same sacrifice come the Vedas. It is the only Ṛgvedic hymn that names all four varṇas together.',
      detailDeva: 'हे सूक्त दहाव्या मंडळाच्या अखेरीजवळ येते. देव या पुरुषालाच यज्ञात अर्पण करतात. त्याच्या शरीरातून सूर्य, चंद्र, आकाश, पृथ्वी आणि चार वर्ण निर्माण होतात, आणि त्याच यज्ञातून वेद येतात. चारही वर्णांची नावे एकत्र सांगणारे ऋग्वेदातले हे एकच सूक्त आहे.',
      verse: {
        deva: 'सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात् ।\nस भूमिं विश्वतो वृत्वात्यतिष्ठद्दशाङ्गुलम् ॥',
        trans: 'sahasraśīrṣā puruṣaḥ sahasrākṣaḥ sahasrapāt |\nsa bhūmiṃ viśvato vṛtvātyatiṣṭhaddaśāṅgulam ||',
        cite: 'RV 10.90.1'
      }
    },
    {
      name: 'Nāsadīya Sūkta',
      nameDeva: 'नासदीय सूक्त',
      page: 'nasadiya-sukta',
      citation: 'RV 10.129',
      citationDeva: 'ऋग्वेद १०.१२९',
      summary: 'The famous Hymn of Creation exploring the origin of the cosmos with deep philosophical inquiry, famously questioning: "Who knows whence it first came into being?"',
      summaryDeva: 'सृष्टी कुठून आली, हा प्रश्न विचारणारे हे प्रसिद्ध सूक्त आहे. ‘ही सृष्टी कुठून झाली, हे खरोखर कोणाला ठाऊक आहे?’ असे ते विचारते.',
      detail: 'In seven brief verses the seer contemplates the state before creation — when there was neither existence nor non-existence, neither death nor immortality, only "the One" breathing without breath. It ends not in dogma but in radical humility: perhaps even the overseer in the highest heaven does not know whence it all arose.',
      detailDeva: 'या सूक्तात फक्त सात ऋचा आहेत. सृष्टीच्या आधी काय होते, याचा ऋषी विचार करतात. तेव्हा असणे नव्हते आणि नसणेही नव्हते. मृत्यू नव्हता आणि अमरत्वही नव्हते. फक्त ‘ते एक’ वाऱ्याशिवाय श्वास घेत होते. शेवटी ऋषी म्हणतात, हे सगळे कुठून आले ते सर्वांत उंच आकाशातल्या अध्यक्षालाही कदाचित ठाऊक नसेल.',
      verse: {
        deva: 'नासदासीन्नो सदासीत्तदानीं नासीद्रजो नो व्योमा परो यत् ।\nकिमावरीवः कुह कस्य शर्मन्नम्भः किमासीद्गहनं गभीरम् ॥',
        trans: 'nāsadāsīnno sadāsīttadānīm nāsīdrajo no vyomā paro yat |\nkimāvarīvaḥ kuha kasya śarmannambhaḥ kimāsīdgahanaṃ gabhīram ||',
        cite: 'RV 10.129.1'
      }
    },
    {
      name: 'Saṃjñāna Sūkta',
      nameDeva: 'संज्ञान सूक्त',
      page: 'sanjnana-sukta',
      citation: 'RV 10.191',
      citationDeva: 'ऋग्वेद १०.१९१',
      summary: 'The final hymn of the Rigveda, offering a powerful prayer for unity, harmony in speech, collective assembly, and common minds.',
      summaryDeva: 'हे ऋग्वेदाचे शेवटचे सूक्त आहे. माणसांनी एकत्र यावे, एकमेकांशी बोलावे आणि मने जुळावीत, अशी प्रार्थना त्यात आहे.',
      detail: 'The closing hymn of the entire Rigveda, attributed to the sage Saṃvanana. Its final verses pray that people walk together, speak together, and know their minds as one — that their assembly (samiti), their purposes, and their hearts be united. It is invoked to this day as a benediction for collective harmony.',
      detailDeva: 'हे सूक्त संवनन ऋषींचे मानतात. लोकांनी एकत्र चालावे, एकत्र बोलावे आणि एकमेकांची मने जाणावीत, असे ते सांगते. त्यांची सभा, हेतू आणि हृदये एक व्हावीत, अशी शेवटी प्रार्थना आहे. एकत्र कामाची सुरुवात करताना आजही हे सूक्त म्हणतात.',
      verse: {
        deva: 'सङ्गच्छध्वं संवदध्वं सं वो मनांसि जानताम् ।\nदेवा भागं यथा पूर्वे सञ्जानाना उपासते ॥',
        trans: 'saṅgacchadhvaṃ saṃvadadhvaṃ saṃ vo manāṃsi jānatām |\ndevā bhāgaṃ yathā pūrve sañjānānā upāsate ||',
        cite: 'RV 10.191.2'
      }
    },
    {
      name: 'Gāyatrī Mantra (from Savitṛ Sūkta)',
      nameDeva: 'गायत्री मंत्र (सवितृ सूक्त)',
      page: 'gayatri-mantra',
      citation: 'RV 3.62.10',
      citationDeva: 'ऋग्वेद ३.६२.१०',
      summary: 'The most widely recited Rigvedic verse, addressed to the solar deity Savitṛ, praying that he inspire our understanding.',
      summaryDeva: 'सविता, म्हणजे सर्वांना प्रेरणा देणारा सूर्यदेव, याला उद्देशून हा मंत्र आहे. त्याने आमच्या बुद्धीला चांगली प्रेरणा द्यावी, अशी प्रार्थना त्यात आहे.',
      detail: 'A single ṛc from a hymn of Viśvāmitra. Long recited daily in the Sandhyā worship, it asks not for wealth or victory but only that the divine light awaken and guide the intellect (dhī). Its 24-syllable Gāyatrī metre gives the verse its name.',
      detailDeva: 'ही विश्वामित्र ऋषींच्या सूक्तातली एक ऋचा आहे. रोजच्या संध्येत ती फार पूर्वीपासून म्हटली जाते. तिच्यात धन किंवा विजय मागितलेला नाही, फक्त बुद्धीला योग्य दिशा मागितली आहे. २४ अक्षरांच्या गायत्री छंदावरून तिला हे नाव मिळाले.',
      verse: {
        deva: 'तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
        trans: 'tat savitur vareṇyaṃ bhargo devasya dhīmahi |\ndhiyo yo naḥ pracodayāt ||',
        cite: 'RV 3.62.10'
      }
    },
    {
      name: 'Vāk Sūkta / Devī Sūkta',
      nameDeva: 'वाक् सूक्त / देवी सूक्त',
      page: 'devi-sukta',
      citation: 'RV 10.125',
      citationDeva: 'ऋग्वेद १०.१२५',
      summary: 'A profound hymn where the goddess Vāk (Speech/Cosmic Power) speaks in the first person, declaring herself as the sustaining energy of the entire universe.',
      summaryDeva: 'या सूक्तात वाणीची देवी स्वतः बोलते. ‘मीच सगळे विश्व धारण करते,’ असे ती सांगते.',
      detail: 'Spoken in the first person by the goddess Vāk (Speech), whom tradition calls the daughter of the seer Ambhṛṇa. She declares that she moves with the Rudras, Vasus and Ādityas, bends the bow for Rudra, and makes mighty whomever she loves. The Śākta tradition holds the hymn in special honour and recites it with the Devī Māhātmya.',
      detailDeva: 'वाक् ही अंभृण ऋषींची कन्या होती, असे परंपरा सांगते. ती म्हणते, मी रुद्र, वसू आणि आदित्यांबरोबर फिरते, रुद्रासाठी धनुष्य ताणते, आणि ज्याच्यावर माझे प्रेम असते त्याला मी बळ देते. देवीच्या उपासनेत या सूक्ताला मोठा मान आहे. देवीमाहात्म्याबरोबर ते म्हटले जाते.',
      verse: {
        deva: 'अहमेव वात इव प्र वाम्यारभमाणा भुवनानि विश्वा ।\nपरो दिवा पर एना पृथिव्यैतावती महिना संबभूव ॥',
        trans: 'ahameva vāta iva pra vāmyārabhamāṇā bhuvanāni viśvā |\nparo divā para enā pṛthivyaitāvatī mahinā saṃbabhūva ||',
        cite: 'RV 10.125.8'
      }
    },
    {
      name: 'Hiraṇyagarbha Sūkta',
      nameDeva: 'हिरण्यगर्भ सूक्त',
      page: 'hiranyagarbha-sukta',
      citation: 'RV 10.121',
      citationDeva: 'ऋग्वेद १०.१२१',
      summary: 'Hymn to the "Golden Womb/Child", celebrating the source of all light, life, and creation, asking rhetorically: "To which deity should we offer our worship?"',
      summaryDeva: 'हिरण्यगर्भ म्हणजे सोन्याचा गर्भ. सगळे काही त्याच्यापासून सुरू झाले, असे हे सूक्त सांगते. ‘कोणत्या देवाला आम्ही हवी अर्पण करावी?’ असा प्रश्न ते पुन्हा पुन्हा विचारते.',
      detail: 'Ten verses trace creation back to the “golden womb” that arose first and became the one lord of all that exists. Every verse but the last closes with the refrain “kasmai devāya haviṣā vidhema”, “to which god shall we offer our worship?” The last verse names Prajāpati.',
      detailDeva: 'या सूक्तात दहा ऋचा आहेत. सर्वांत आधी हिरण्यगर्भ प्रकटला आणि तोच सगळ्याचा एकमेव स्वामी झाला, असे ते सांगते. शेवटची ऋचा सोडली, तर प्रत्येक ऋचा ‘कस्मै देवाय हविषा विधेम’ या प्रश्नाने संपते. शेवटच्या ऋचेत प्रजापतीचे नाव येते.',
      verse: {
        deva: 'हिरण्यगर्भः समवर्तताग्रे भूतस्य जातः पतिरेक आसीत् ।\nस दाधार पृथिवीं द्यामुतेमां कस्मै देवाय हविषा विधेम ॥',
        trans: 'hiraṇyagarbhaḥ samavartatāgre bhūtasya jātaḥ patireka āsīt |\nsa dādhāra pṛthivīṃ dyāmutemāṃ kasmai devāya haviṣā vidhema ||',
        cite: 'RV 10.121.1'
      }
    },
    {
      name: 'Agni Sūkta',
      nameDeva: 'अग्निसूक्त',
      page: 'agni-sukta',
      citation: 'RV 1.1',
      citationDeva: 'ऋग्वेद १.१',
      summary: 'The very first hymn of the Rigveda, by the seer Madhucchandas, invoking Agni as the priest of the sacrifice and the messenger who carries offerings between humans and the gods.',
      summaryDeva: 'हे ऋग्वेदाचे पहिले सूक्त आहे. ते मधुच्छंदस् ऋषींचे मानतात. अग्नी हा यज्ञाचा पुरोहित आणि माणसांची आहुती देवांपर्यंत नेणारा दूत आहे, असे त्यात म्हटले आहे.',
      detail: 'Standing at the very threshold of the Veda, its nine verses praise Agni as purohita — the god-priest who carries every offering to the devas and brings their blessings back. Agni is hailed as the most ancient yet ever-new, the guardian of ṛta (cosmic order), and as approachable as a father to his son.',
      detailDeva: 'या सूक्तात नऊ ऋचा आहेत. अग्नी प्रत्येक आहुती देवांकडे नेतो आणि देवांना यज्ञात घेऊन येतो. जुन्या ऋषींनी त्याची स्तुती केली आणि नवे ऋषीही करतात. मुलाला वडिलांकडे सहज जाता येते, तसेच आम्हालाही तुझ्याकडे येता यावे, अशी शेवटी प्रार्थना आहे.',
      verse: {
        deva: 'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।\nहोतारं रत्नधातमम् ॥',
        trans: 'agnimīḷe purohitaṃ yajñasya devamṛtvijam |\nhotāraṃ ratnadhātamam ||',
        cite: 'RV 1.1.1'
      }
    },
    {
      name: 'Nadī Sūkta (River Hymn)',
      nameDeva: 'नदी सूक्त',
      page: 'nadi-sukta',
      citation: 'RV 10.75',
      citationDeva: 'ऋग्वेद १०.७५',
      summary: 'A hymn to the rivers, naming and praising the great waters of the Sapta-Sindhu from the Gaṅgā in the east to the Sindhu and beyond — a vital source for the geography of Vedic India.',
      summaryDeva: 'या सूक्तात नद्यांची स्तुती आहे. पूर्वेच्या गंगेपासून पश्चिमेच्या सिंधूपर्यंत अनेक नद्यांची नावे त्यात येतात. वेदकाळातला भूगोल समजण्यासाठी ते फार उपयोगी आहे.',
      detail: 'Attributed to the seer Sindhukṣit, it calls the rivers by name from east to west: Gaṅgā, Yamunā, Sarasvatī, Śutudrī (Sutlej), Paruṣṇī (Ravi), Asiknī (Chenab), Vitastā (Jhelum). It likens the streams running to the Sindhu to lowing mother-cows hastening to their calves. It is one of the main textual sources for the rivers known to the Ṛgvedic poets.',
      detailDeva: 'हे सूक्त सिंधुक्षित ऋषींचे मानतात. गंगा, यमुना, सरस्वती, शुतुद्री (सतलज), परुष्णी (रावी), असिक्नी (चिनाब) आणि वितस्ता (झेलम) या नद्यांना ते पूर्वेकडून पश्चिमेकडे क्रमाने हाक मारते. वासरांकडे हंबरत धावणाऱ्या गाईंसारख्या या नद्या सिंधूकडे धावतात, असे त्यात म्हटले आहे.',
      verse: {
        deva: 'इमं मे गङ्गे यमुने सरस्वति शुतुद्रि स्तोमं सचता परुष्ण्या ।\nअसिक्न्या मरुद्वृधे वितस्तयार्जीकीये शृणुह्या सुषोमया ॥',
        trans: 'imaṃ me gaṅge yamune sarasvati śutudri stomaṃ sacatā paruṣṇyā |\nasiknyā marudvṛdhe vitastayārjīkīye śṛṇuhyā suṣomayā ||',
        cite: 'RV 10.75.5'
      }
    },
    {
      name: 'Aghamarṣaṇa Sūkta',
      nameDeva: 'अघमर्षण सूक्त',
      page: 'aghamarshana-sukta',
      citation: 'RV 10.190',
      citationDeva: 'ऋग्वेद १०.१९०',
      summary: 'A short creation hymn declaring that ṛta (order) and satya (truth) were born first from tapas (heat); recited in the rite of washing away sins.',
      summaryDeva: 'या छोट्या सूक्तात सृष्टी कशी झाली ते सांगितले आहे. तपातून आधी ऋत, म्हणजे जगाचा नियम, आणि सत्य जन्मले. पाप धुऊन जावे म्हणून ते म्हटले जाते.',
      detail: 'Just three verses, attributed to the seer Aghamarṣaṇa, sketch a sequence of creation: from tapas arose ṛta and satya, then night, then the surging ocean, then the year that orders day and night — and the Ordainer (Dhātṛ) fashioned sun and moon, sky and earth, just as before. Its recitation during ritual bathing is held to dissolve sin, giving the hymn its name.',
      detailDeva: 'या सूक्तात फक्त तीन ऋचा आहेत आणि ते अघमर्षण ऋषींचे मानतात. तपातून ऋत आणि सत्य झाले, मग रात्र, मग समुद्र आणि मग वर्ष झाले. त्यानंतर विधात्याने पूर्वीसारखेच सूर्य, चंद्र, आकाश आणि पृथ्वी घडवली. स्नानाच्या वेळी ते म्हटले की पाप धुतले जाते, अशी श्रद्धा आहे. ‘अघमर्षण’ या शब्दाचा अर्थही पाप पुसणारे असाच आहे.',
      verse: {
        deva: 'ऋतं च सत्यं चाभीद्धात्तपसोऽध्यजायत ।\nततो रात्र्यजायत ततः समुद्रो अर्णवः ॥',
        trans: 'ṛtaṃ ca satyaṃ cābhīddhāttapaso\'dhyajāyata |\ntato rātryajāyata tataḥ samudro arṇavaḥ ||',
        cite: 'RV 10.190.1'
      }
    },
    {
      name: 'Akṣa Sūkta (The Gambler\'s Lament)',
      nameDeva: 'अक्ष सूक्त (द्यूत सूक्त)',
      page: 'aksha-sukta',
      citation: 'RV 10.34',
      citationDeva: 'ऋग्वेद १०.३४',
      summary: 'A very human hymn in which a gambler laments his ruin by the dice and the loss of his wife and home. It ends with the advice to leave the dice and work the field.',
      summaryDeva: 'जुगारामुळे सर्वस्व गमावलेला माणूस या सूक्तात बोलतो. पत्नी आणि घर दुरावल्याचे दुःख तो सांगतो. ‘फासे सोड, शेती कर,’ असा सल्ला शेवटी येतो.',
      detail: 'Unusual in the Ṛgveda for its worldly, confessional tone, it gives voice to a man enslaved by the rattling brown dice of the vibhīdaka nut. They bring him no lasting joy, yet he cannot resist them; his wife pushes him away and his mother grieves. Near the close comes the counsel of Savitṛ: do not gamble, plough your field, prize what you have; there are your cattle and your wife.',
      detailDeva: 'बेहड्याच्या फळांचे फासे खुळखुळले की या माणसाचा निर्धार मोडतो. पत्नी त्याला दूर लोटते आणि आई दुःखात असते, हे त्याला दिसत असते. शेवटी सविता देव त्याला सांगतो, ‘जुगार खेळू नकोस, शेती कर. जे आहे त्यात आनंद मान. तिथेच तुझ्या गाई आहेत आणि तिथेच तुझी पत्नी आहे.’ ऋग्वेदात इतके घरगुती बोलणे क्वचितच आढळते.',
      verse: {
        deva: 'अक्षैर्मा दीव्यः कृषिमित्कृषस्व वित्ते रमस्व बहु मन्यमानः ।\nतत्र गावः कितव तत्र जाया तन्मे वि चष्टे सवितायमर्यः ॥',
        trans: 'akṣairmā dīvyaḥ kṛṣimit kṛṣasva vitte ramasva bahu manyamānaḥ |\ntatra gāvaḥ kitava tatra jāyā tanme vi caṣṭe savitāyamaryaḥ ||',
        cite: 'RV 10.34.13'
      }
    },
    {
      name: 'Maṇḍūka Sūkta (Hymn of the Frogs)',
      nameDeva: 'मण्डूक सूक्त (बेडकांचे सूक्त)',
      page: 'manduka-sukta',
      citation: 'RV 7.103',
      citationDeva: 'ऋग्वेद ७.१०३',
      summary: 'A vivid hymn comparing the frogs that croak in chorus at the first monsoon rains to Vedic priests chanting in unison around the sacrificial fire.',
      summaryDeva: 'पहिला पाऊस पडला की बेडूक एका सुरात ओरडू लागतात. यज्ञात एकत्र मंत्र म्हणणाऱ्या पुरोहितांशी त्यांची तुलना या सूक्तात केली आहे.',
      detail: 'Attributed to Vasiṣṭha, it watches the frogs lie silent and dry through the year, then burst into voice when the rains arrive, one taking up the call of another like pupils repeating a teacher’s recitation. Some read it as gentle humour, others as a prayer for rain. Either way it shows a poet who watched nature closely.',
      detailDeva: 'हे सूक्त वसिष्ठ ऋषींचे मानतात. वर्षभर बेडूक कोरडे आणि गप्प पडून असतात. पाऊस येताच ते ओरडू लागतात. शिष्य गुरूंच्या मागून पाठ म्हणतात, तसा एक बेडूक दुसऱ्याची हाक उचलतो. काही जण यात विनोद पाहतात, तर काही जण पावसाची प्रार्थना. कवीने निसर्ग बारकाईने पाहिला आहे, हे मात्र नक्की.',
      verse: {
        deva: 'संवत्सरं शशयाना ब्राह्मणा व्रतचारिणः ।\nवाचं पर्जन्यजिन्वितां प्र मण्डूका अवादिषुः ॥',
        trans: 'saṃvatsaraṃ śaśayānā brāhmaṇā vratacāriṇaḥ |\nvācaṃ parjanyajinvitāṃ pra maṇḍūkā avādiṣuḥ ||',
        cite: 'RV 7.103.1'
      }
    }
  ],
  yajur: [
    {
      name: 'Śrī Rudram (Namakam)',
      nameDeva: 'श्रीरुद्रम् (नमकम्)',
      page: 'shri-rudra',
      citation: 'TS 4.5 / VS 16',
      citationDeva: 'तैत्तिरीय ४.५ / वाजसनेयी १६',
      summary: 'A magnificent hymn addressed to Rudra (Shiva) in both his fierce and benevolent aspects, invoking peace, protection, and universal well-being.',
      summaryDeva: 'रुद्राच्या उग्र आणि शांत अशा दोन्ही रूपांना या मंत्रांत नमस्कार केला आहे. त्याने राग आवरावा आणि सर्वांचे रक्षण करावे, अशी प्रार्थना त्यात आहे.',
      verse: {
        deva: 'नमस्ते रुद्र मन्यव उतो त इषवे नमः ।\nनमस्ते अस्तु धन्वने बाहुभ्यामुत ते नमः ॥',
        trans: 'namaste rudra manyava uto ta iṣave namaḥ |\nnamaste astu dhanvane bāhubhyāmuta te namaḥ ||',
        cite: 'TS 4.5.1.1'
      }
    },
    {
      name: 'Camakam',
      nameDeva: 'चमकम्',
      page: 'shri-rudra',
      citation: 'TS 4.7',
      citationDeva: 'तैत्तिरीय ४.७',
      summary: 'A companion hymn to Sri Rudram, praying for daily physical, mental, agricultural, and spiritual blessings using the repeating refrain "ca me" (and to me).',
      summaryDeva: 'श्रीरुद्राच्या पाठानंतर हे मंत्र म्हणतात. ‘च मे’, म्हणजे ‘आणि मला मिळो’, हे शब्द त्यात पुन्हा पुन्हा येतात. अन्न, आरोग्य, सुख आणि बुद्धी असे सगळे त्यात मागितले आहे.',
      verse: {
        deva: 'शं च मे मयश्च मे प्रियं च मेऽनुकामश्च मे ।\nकामश्च मे सौमनसश्च मे भद्रं च मे श्रेयश्च मे ॥',
        trans: 'śaṃ ca me mayaśca me priyaṃ ca me\'nukāmaśca me |\nkāmaśca me saumanasaśca me bhadraṃ ca me śreyaśca me ||',
        cite: 'TS 4.7.3'
      }
    },
    {
      name: 'Śivasaiṅkalpa Sūkta',
      nameDeva: 'शिवसङ्कल्प सूक्त',
      page: 'shivasankalpa-sukta',
      citation: 'VS 34.1-6',
      citationDeva: 'वाजसनेयी ३४.१-६',
      summary: 'A beautiful prayer of six verses from the Shukla Yajurveda, focusing on the mind and requesting that it always resolve upon noble and auspicious thoughts.',
      summaryDeva: 'शुक्ल यजुर्वेदातल्या सहा मंत्रांचे हे प्रसिद्ध सूक्त आहे. ‘माझ्या मनात नेहमी चांगले संकल्प असोत,’ अशी प्रार्थना प्रत्येक मंत्राच्या शेवटी येते.',
      verse: {
        deva: 'यज्जाग्रतो दूरमुदैति दैवं तदु सुप्तस्य तथैवैति ।\nदूरङ्गमं ज्योतिषां ज्योतिरेकं तन्मे मनः शिवसङ्कल्पमस्तु ॥',
        trans: 'yajjāgrato dūramudaiti daivaṃ tadu suptasya tathaivaiti |\ndūraṅgamaṃ jyotiṣāṃ jyotirekaṃ tanme manaḥ śivasaṅkalpamastu ||',
        cite: 'VS 34.1'
      }
    },
    {
      name: 'Īśāvāsya Mantras (Īśa Upaniṣad)',
      nameDeva: 'ईशावास्य मंत्र (ईशोपनिषद)',
      citation: 'VS 40',
      citationDeva: 'वाजसनेयी ४०',
      summary: 'The entire 40th and final chapter of the Shukla Yajurveda Samhita, which forms the famous Ishavasya Upanishad, exploring self-realization and action without attachment.',
      summaryDeva: 'शुक्ल यजुर्वेद संहितेचा चाळिसावा, म्हणजे शेवटचा अध्याय हेच ईशोपनिषद आहे. आसक्ती न ठेवता कर्म कसे करावे आणि स्वतःला कसे ओळखावे, हे त्यात सांगितले आहे.',
      verse: {
        deva: 'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् ।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥',
        trans: 'īśā vāsyamidaṃ sarvaṃ yatkiñca jagatyāṃ jagat |\ntena tyaktena bhuñjīthā mā gṛdhaḥ kasyasviddhanam ||',
        cite: 'VS 40.1'
      }
    },
    {
      name: 'Mahāmṛtyuñjaya Mantra',
      nameDeva: 'महामृत्युंजय मंत्र',
      page: 'mahamrityunjaya-mantra',
      citation: 'VS 3.60 / TS 1.8.6',
      citationDeva: 'वाजसनेयी ३.६० / तैत्तिरीय १.८.६',
      summary: 'A verse to Tryambaka (Rudra, later Shiva), asking to be freed from death as a ripe cucumber comes away from its stalk.',
      summaryDeva: 'त्र्यंबक, म्हणजे तीन डोळ्यांचा शिव, याची ही प्रार्थना आहे. पिकलेली काकडी देठापासून सहज सुटते, तसे मला मृत्यूपासून सोडव, असे त्यात मागितले आहे.',
      verse: {
        deva: 'त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥',
        trans: 'tryambakaṃ yajāmahe sugandhiṃ puṣṭi-vardhanam |\nurvārukam iva bandhanān mṛtyor mukṣīya mā\'mṛtāt ||',
        cite: 'VS 3.60'
      }
    },
    {
      name: 'Śānti Mantra',
      nameDeva: 'शांतिमंत्र',
      page: 'shanti-mantra',
      citation: 'VS 36.17',
      citationDeva: 'वाजसनेयी ३६.१७',
      summary: 'A prayer for peace in the sky, the air, the earth, waters, plants and trees, in the gods and in Brahman, and finally in oneself.',
      summaryDeva: 'आकाश, पृथ्वी, पाणी, वनस्पती, देव आणि ब्रह्म या सगळ्यांत शांती असो, अशी ही प्रार्थना आहे. ‘ती शांती मलाही मिळो,’ असे शेवटी म्हटले आहे.',
      verse: {
        deva: 'द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः ।\nवनस्पतयः शान्तिर्विश्वेदेवाः शान्तिर्ब्रह्म शान्तिः सर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि ॥',
        trans: 'dyauḥ śāntirantarikṣaṃ śāntiḥ pṛthivī śāntirāpaḥ śāntiroṣadhayaḥ śāntiḥ |\nvanaspatayaḥ śāntirviśvedevāḥ śāntirbrahma śāntiḥ sarvaṃ śāntiḥ śāntireva śāntiḥ sā mā śāntiredhi ||',
        cite: 'VS 36.17'
      }
    }
  ],
  sama: [
    {
      name: 'Bṛhat Sāma',
      nameDeva: 'बृहत् साम',
      citation: 'SV Gāna Tradition',
      citationDeva: 'सामवेद गान परंपरा',
      summary: 'A grand melody sung in the great Soma rites and linked in the Brāhmaṇas with the sky. In the Bhagavad Gita (10.35) Krishna says: “Of sāmans I am the Bṛhat-sāman.” The verse below is Gita 10.22, where he calls himself the Sāmaveda among the Vedas.',
      summaryDeva: 'मोठ्या सोमयज्ञात हे साम गातात. ब्राह्मण ग्रंथ त्याचे नाते आकाशाशी जोडतात. ‘सामांमध्ये मी बृहत्साम आहे,’ असे श्रीकृष्ण गीतेत (१०.३५) म्हणतात. खालचा श्लोक मात्र गीता १०.२२ आहे.',
      verse: {
        deva: 'वेदानां सामवेदोऽस्मि देवानामस्मि वासवः ।\nइन्द्रियाणां मनश्चास्मि भूतानामस्मि चेतना ॥',
        trans: 'vedānāṃ sāmavedo\'smi devānāmasmi vāsavaḥ |\nindriyāṇāṃ manaścāsmi bhūtānāmasmi cetanā ||',
        cite: 'Bhagavad Gītā 10.22'
      }
    },
    {
      name: 'Rathantara Sāma',
      nameDeva: 'रथन्तर साम',
      citation: 'SV 1.233',
      citationDeva: 'सामवेद १.२३३',
      summary: 'One of the most honoured melodies of the Sāmaveda, linked in the Brāhmaṇas with the earth, as the Bṛhat is with the sky. It is sung on the verse “abhi tvā śūra nonumaḥ”. The verse shown below is the opening of the Sāmaveda.',
      summaryDeva: 'सामवेदातल्या सर्वांत मानाच्या सामांपैकी हे एक आहे. बृहत् सामाचे नाते आकाशाशी, तर याचे पृथ्वीशी मानतात. ते ‘अभि त्वा शूर नोनुमः’ या ऋचेवर गातात. खाली सामवेदाची पहिली ऋचा दिली आहे.',
      verse: {
        deva: 'अग्न आ याहि वीतये गृणानो हव्यदातये ।\nनि होता सत्सि बर्हिषि ॥',
        trans: 'agna ā yāhi vītaye gṛṇāno havyadātaye |\nni hotā satsi barhiṣi ||',
        cite: 'SV 1.1.1'
      }
    },
    {
      name: 'Vāmadevya Sāma',
      nameDeva: 'वामदेव्य साम',
      citation: 'SV 1.169',
      citationDeva: 'सामवेद १.१६९',
      summary: 'A gentle melody sung on the verse “kayā naś citra” to bring peace and to set right what may have gone wrong in a rite.',
      summaryDeva: 'हे साम ‘कया नश्चित्र’ या ऋचेवर गातात. शांती लाभावी आणि विधीत काही चुकले असल्यास ते सुधारावे, म्हणून ते म्हटले जाते.',
      verse: {
        deva: 'कया नश्चित्र आ भुवदूती सदावृधः सखा ।\nकया शचिष्ठया वृता ॥',
        trans: 'kayā naścitra ā bhuvadūtī sadāvṛdhaḥ sakhā |\nkayā śaciṣṭhayā vṛtā ||',
        cite: 'SV 1.169'
      }
    },
    {
      name: 'Pavamāna Soma Chants',
      nameDeva: 'पवमान सोम गान',
      citation: 'SV 1.467',
      citationDeva: 'सामवेद १.४६७',
      summary: 'Chants sung while the Soma juice is pressed and strained, praising the drink as it flows clear.',
      summaryDeva: 'सोमरस गाळून शुद्ध करताना ही सामे गातात. पवमान म्हणजे गाळला जाणारा, शुद्ध होणारा सोम. त्याचीच स्तुती यात आहे.',
      verse: {
        deva: 'उच्चा ते जातम् अंधसो दिवि सद्भूम्या ददे ।\nउग्रं शर्म महि श्रवः ॥',
        trans: 'uccā te jātam andhaso divi sad bhūmyā dade |\nugraṃ śarma mahi śravaḥ ||',
        cite: 'SV 1.467'
      }
    },
    {
      name: 'Jyeṣṭha Sāma',
      nameDeva: 'ज्येष्ठ साम',
      citation: 'SV 1.67',
      citationDeva: 'सामवेद १.६७',
      summary: 'The “Elder Chants”, a small group of melodies held especially sacred. Tradition credits their recitation with removing sins.',
      summaryDeva: 'ज्येष्ठ साम म्हणजे मोठ्या मानाची काही निवडक सामे. त्यांच्या पठणाने पाप दूर होते, असे परंपरा मानते. खालच्या ऋचेत अग्नीची स्तुती आहे.',
      verse: {
        deva: 'मूर्धानं दिवो अरतिं पृथिव्या वैश्वानरमृत आ जातमग्निम् ।\nकविं सम्राजमतिथिं जनानामासन्ना पात्रं जनयन्त देवाः ॥',
        trans: 'mūrdhānaṃ divo aratiṃ pṛthivyā vaiśvānaramṛta ā jātamagnim |\nkaviṃ samrājamatithiṃ janānāmāsannā pātraṃ janayanta devāḥ ||',
        cite: 'SV 1.67'
      }
    }
  ],
  atharva: [
    {
      name: 'Bhūmi Sūkta (Pṛthivī Sūkta)',
      nameDeva: 'भूमि सूक्त (पृथ्वी सूक्त)',
      page: 'bhumi-sukta',
      citation: 'AV 12.1',
      citationDeva: 'अथर्ववेद १२.१',
      summary: 'A 63-verse hymn to the Earth as mother. It praises her mountains, rivers, plants and peoples, and asks that whatever is dug from her may quickly grow again.',
      summaryDeva: 'या सूक्तात ६३ मंत्र आहेत आणि त्यांत पृथ्वीला आई म्हटले आहे. तिचे डोंगर, नद्या, वनस्पती आणि माणसे यांची त्यात स्तुती आहे. ‘आम्ही तुझ्यातून जे खणून काढतो ते पुन्हा लवकर उगवो,’ अशी प्रार्थनाही आहे.',
      verse: {
        deva: 'शिला भूमिरश्मा पांसुः सा भूमिः संधृता धृता ।\nतस्यै हिरण्यवक्षसे पृथिव्या अकरं नमः ॥\nमाता भूमिः पुत्रो अहं पृथिव्याः ॥',
        trans: 'śilā bhūmir aśmā pāṃsuḥ sā bhūmiḥ saṃdhṛtā dhṛtā |\ntasyai hiraṇyavakṣase pṛthivyā akaraṃ namaḥ ||\nmātā bhūmiḥ putro ahaṃ pṛthivyāḥ ||',
        cite: 'AV 12.1.26 / 12.1.12'
      }
    },
    {
      name: 'Prāṇa Sūkta',
      nameDeva: 'प्राण सूक्त',
      page: 'prana-sukta',
      citation: 'AV 11.4',
      citationDeva: 'अथर्ववेद ११.४',
      summary: 'A profound hymn glorifying Prāṇa (the vital breath/life-force) as the supreme ruler of all beings, which animates the universe.',
      summaryDeva: 'हे सूक्त प्राणाला, म्हणजे आपल्या श्वासातल्या जीवनशक्तीला नमस्कार करते. सगळे जग त्याच्याच ताब्यात आहे, असे ते सांगते.',
      verse: {
        deva: 'प्राणाय नमो यस्य सर्वमिदं वशे ।\nयो भूतः सर्वस्येश्वरो यस्मिन् सर्वं प्रतिष्ठितम् ॥',
        trans: 'prāṇāya namo yasya sarvamidaṃ vaśe |\nyo bhūtaḥ sarvasyeśvaro yasmin sarvaṃ pratiṣṭhitam ||',
        cite: 'AV 11.4.1'
      }
    },
    {
      name: 'Kāla Sūkta',
      nameDeva: 'काल सूक्त',
      page: 'kala-sukta',
      citation: 'AV 19.53-54',
      citationDeva: 'अथर्ववेद १९.५३-५४',
      summary: 'A philosophical hymn that pictures Time (Kāla) as a horse with seven reins, the maker of heaven and earth and the ruler of all.',
      summaryDeva: 'या सूक्तात काळाला सात लगामांच्या घोड्याची उपमा दिली आहे. आकाश, पृथ्वी आणि सगळे प्राणी काळातूनच निर्माण झाले, असे ते सांगते.',
      verse: {
        deva: 'कालो अश्वो वहति सप्तरश्मिः सहस्राक्षो अजरो भूरिरेताः ।\nतमारोहन्ति कवयो विपश्चितस्तस्य चक्रा भुवनानि विश्वा ॥',
        trans: 'kālo aśvo vahati saptaraśmiḥ sahasrākṣo ajaro bhūriretāḥ |\ntamārohanti kavayo vipaścitastasya cakrā bhuvanāni viśvā ||',
        cite: 'AV 19.53.1'
      }
    },
    {
      name: 'Brahma-Cārī Sūkta',
      nameDeva: 'ब्रह्मचारी सूक्त',
      page: 'brahmachari-sukta',
      citation: 'AV 11.5',
      citationDeva: 'अथर्ववेद ११.५',
      summary: 'Praises the Vedic student (Brahmachari), whose discipline and austerity (Tapas) are said to hold up earth and heaven.',
      summaryDeva: 'गुरूंकडे राहून शिकणाऱ्या ब्रह्मचाऱ्याची या सूक्तात स्तुती आहे. त्याच्या तपामुळे पृथ्वी आणि आकाश टिकून आहेत, असे ते सांगते.',
      verse: {
        deva: 'ब्रह्मचारीष्णंश्चरति रोदसी उभे तस्मिन्देवाः संमनसो भवन्ति ।\nस दाधार पृथिवीं दिवं च स आचार्यं तपसा पिपर्ति ॥',
        trans: 'brahmacārīṣṇaṃścarati rodasī ubhe tasmindevāḥ saṃmanaso bhavanti |\nsa dādhāra pṛthivīṃ divaṃ ca sa ācāryaṃ tapasā piparti ||',
        cite: 'AV 11.5.1'
      }
    },
    {
      name: 'Bhaiṣajya Sūkta',
      nameDeva: 'भैषज्य सूक्त',
      citation: 'AV 1.2',
      citationDeva: 'अथर्ववेद १.२',
      summary: 'One of the many healing hymns of the Atharvaveda. This one uses the reed, called the son of the Rain and the Earth, as a remedy. Later āyurvedic authors linked their own tradition with this Veda.',
      summaryDeva: 'अथर्ववेदात आजार बरे करण्यासाठी अनेक सूक्ते आहेत, त्यांतले हे एक आहे. त्यात बोरू या वनस्पतीचा उपाय म्हणून उपयोग केला आहे. पाऊस आणि पृथ्वी हे बोरूचे आईवडील आहेत, असे त्यात म्हटले आहे.',
      verse: {
        deva: 'विद्मा शरस्य पितरं पर्जन्यं भूरिधायसम् ।\nविद्मो ष्वस्य मातरं पृथिवीं भूरिवर्पसम् ॥',
        trans: 'vidmā śarasya pitaraṃ parjanyaṃ bhūridhāyasam |\nvidmo ṣvasya mātaraṃ pṛthivīṃ bhūrivarpasam ||',
        cite: 'AV 1.2.1'
      }
    },
    {
      name: 'Kāma Sūkta',
      nameDeva: 'काम सूक्त',
      citation: 'AV 19.52',
      citationDeva: 'अथर्ववेद १९.५२',
      summary: 'Hymn to Kāma (desire), called the first seed of mind, which was there before the rest of creation.',
      summaryDeva: 'काम म्हणजे इच्छा. सृष्टीच्या आरंभी मनाचे पहिले बीज म्हणून इच्छाच होती, असे हे सूक्त सांगते, आणि तिच्याकडे समृद्धी मागते.',
      verse: {
        deva: 'कामस्तदग्रे समवर्तत मनसो रेतः प्रथमं यदासीत् ।\nस काम कामेन बृहता सयोनी रायस्पोषं यजमानाय धेहि ॥',
        trans: 'kāmastadagre samavartata manaso retaḥ prathamaṃ yadāsīt |\nsa kāma kāmena bṛhatā sayonī rāyaspoṣaṃ yajamānāya dhehi ||',
        cite: 'AV 19.52.1'
      }
    }
  ]
};

const BRAHMANAS_DATA: Record<string, Shakha[]> = {
  rig: [
    {
      name: 'Aitareya Brāhmaṇa',
      deva: 'ऐतरेय ब्राह्मण',
      category: 'Śākala recension',
      categoryDeva: 'शाकल शाखा',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '40 adhyāyas in 8 pañcikās',
      structureDeva: '४० अध्याय, ८ पंचिका',
      region: 'Pan-Indian; principal Rigvedic Brāhmaṇa',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Traditionally attributed to sage Mahidāsa Aitareya. The principal Brāhmaṇa of the Rigveda. Treats the Soma sacrifice in detail, along with the Agnihotra and the royal consecration (Rājasūya), and contains the famous Śunaḥśepa narrative, one of the early extended stories in Indic literature.',
      descDeva: 'हा ऋग्वेदाचा मुख्य ब्राह्मण ग्रंथ आहे. तो महिदास ऐतरेय यांचा मानतात. सोमयज्ञ, अग्निहोत्र आणि राजाचा राजसूय अभिषेक यांचे वर्णन त्यात आहे. शुनःशेपाची प्रसिद्ध कथाही त्यातच आहे.'
    },
    {
      name: 'Kauṣītaki / Śāṅkhāyana Brāhmaṇa',
      deva: 'कौषीतकी / शांखायन ब्राह्मण',
      category: 'Bāṣkala / Śāṅkhāyana recension',
      categoryDeva: 'बाष्कल / शांखायन शाखा',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '30 adhyāyas',
      structureDeva: '३० अध्याय',
      region: 'Historically Gujarat & Rajasthan; surviving in manuscripts',
      regionDeva: 'पूर्वी गुजरात व राजस्थानात',
      desc: 'The second surviving Rigvedic Brāhmaṇa, and more systematic than the Aitareya. It proceeds from the setting up of the fires through the Agnihotra, the new- and full-moon rites and the four-monthly rites to the soma sacrifices. The accompanying Kauṣītaki Āraṇyaka and Upaniṣad continue the same line.',
      descDeva: 'ऋग्वेदाचा हा दुसरा उपलब्ध ब्राह्मण आहे. त्याची मांडणी ऐतरेयापेक्षा अधिक नीट आहे. अग्नीची स्थापना, अग्निहोत्र, अमावस्या-पौर्णिमेचे विधी, चार महिन्यांनी येणारे विधी आणि सोमयज्ञ असा त्याचा क्रम आहे.'
    },
    {
      name: 'Paiṅgi Brāhmaṇa',
      deva: 'पैङ्गि ब्राह्मण',
      category: 'Lost Rigvedic recension',
      categoryDeva: 'लुप्त ऋग्वेद शाखा',
      status: 'Lost',
      statusDeva: 'लुप्त',
      structure: 'No surviving text; cited by later commentators',
      structureDeva: 'मूळ ग्रंथ उपलब्ध नाही, फक्त उल्लेख मिळतात',
      region: 'Historically Northern India',
      regionDeva: 'पूर्वी उत्तर भारतात',
      desc: 'A Brāhmaṇa belonging to a now-lost Rigvedic shakha (probably Paiṅgi). Quoted by Sāyaṇa and other mediaeval commentators on the Veda, but the independent text has not survived.',
      descDeva: 'हा ऋग्वेदाच्या लुप्त झालेल्या पैंगी शाखेचा ब्राह्मण आहे. सायणाचार्य आणि इतर भाष्यकारांनी त्यातली वाक्ये उद्धृत केली आहेत, पण मूळ ग्रंथ आज उपलब्ध नाही.'
    }
  ],
  yajur: [
    {
      name: 'Śatapatha Brāhmaṇa — Mādhyandina',
      deva: 'शतपथ ब्राह्मण (माध्यंदिन)',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '14 kāṇḍas, 100 adhyāyas, 7,624 kaṇḍikās',
      structureDeva: '१४ कांडे, १०० अध्याय, ७,६२४ कंडिका',
      region: 'North & Central India',
      regionDeva: 'उत्तर व मध्य भारत',
      desc: 'The “Brāhmaṇa of a Hundred Paths”, the longest single text of Vedic prose. Attributed in part to Yājñavalkya. Treats the major Vedic rites, including the Pravargya, the Aśvamedha and the Agnicayana fire-altar, contains the earliest surviving Indic flood narrative (Manu and the fish), and ends with the Bṛhadāraṇyaka Upaniṣad.',
      descDeva: 'शतपथ म्हणजे शंभर मार्गांचा. वेदातल्या गद्याचा हा सर्वांत मोठा ग्रंथ आहे. त्यातला बराच भाग याज्ञवल्क्यांच्या नावावर आहे. मोठे यज्ञ, अग्निवेदीची रचना आणि मनू व माशाची कथा त्यात आहे. त्याचा शेवट बृहदारण्यक उपनिषदाने होतो.'
    },
    {
      name: 'Śatapatha Brāhmaṇa — Kāṇva',
      deva: 'शतपथ ब्राह्मण (काण्व)',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '17 kāṇḍas, 104 adhyāyas',
      structureDeva: '१७ कांडे, १०४ अध्याय',
      region: 'South India, Maharashtra, Odisha',
      regionDeva: 'दक्षिण भारत, महाराष्ट्र, ओडिशा',
      desc: 'The Kāṇva recension of the Śatapatha — textually close to the Mādhyandina but differently divided, shorter in some passages and longer in others. Both recensions are accepted and chanted.',
      descDeva: 'ही शतपथ ब्राह्मणाची काण्व शाखेतली आवृत्ती आहे. ती माध्यंदिन आवृत्तीसारखीच आहे, पण भागांची विभागणी वेगळी आहे. काही ठिकाणी ती छोटी आहे, तर काही ठिकाणी मोठी. दोन्ही आवृत्त्या प्रमाण मानतात.'
    },
    {
      name: 'Taittirīya Brāhmaṇa',
      deva: 'तैत्तिरीय ब्राह्मण',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '3 kāṇḍas, 28 prapāṭhakas',
      structureDeva: '३ कांडे, २८ प्रपाठक',
      region: 'South India',
      regionDeva: 'दक्षिण भारत',
      desc: 'A continuation of the Taittirīya Saṃhitā in the same Black-Yajurveda manner, interleaving mantra and prose explanation. Treats the offerings to the Nakṣatras, the Aśvamedha and the Puruṣamedha, and tells an early version of the Naciketas story.',
      descDeva: 'हा तैत्तिरीय संहितेचाच पुढचा भाग म्हणता येईल. त्यातही मंत्र आणि गद्य स्पष्टीकरण एकत्र आहे. नक्षत्रांसाठी करायचे यज्ञ, अश्वमेध आणि पुरुषमेध यांचे वर्णन त्यात आहे. नचिकेताची जुनी कथाही त्यात मिळते.'
    },
    {
      name: 'Maitrāyaṇī Brāhmaṇa',
      deva: 'मैत्रायणी ब्राह्मण',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: 'No separate Brāhmaṇa text; exposition embedded in the Saṃhitā',
      structureDeva: 'स्वतंत्र ग्रंथ नाही, स्पष्टीकरण संहितेतच',
      region: 'Western Maharashtra, Gujarat',
      regionDeva: 'पश्चिम महाराष्ट्र, गुजरात',
      desc: 'In the Maitrāyaṇī school the Brāhmaṇa-style material is not a separate book. It is woven into the prose passages of the Maitrāyaṇī Saṃhitā itself. The mixing of mantra and explanation is typical of the Kṛṣṇa Yajurveda. The Maitrāyaṇī Upaniṣad continues this line.',
      descDeva: 'मैत्रायणी शाखेचा वेगळा ब्राह्मण ग्रंथ नाही. विधींचे स्पष्टीकरण मैत्रायणी संहितेच्या गद्य भागातच आहे. मंत्र आणि स्पष्टीकरण एकत्र असणे, हे कृष्ण यजुर्वेदाचे वैशिष्ट्यच आहे.'
    },
    {
      name: 'Kāṭhaka Brāhmaṇa',
      deva: 'काठक ब्राह्मण',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: 'Fragments only; main Brāhmaṇa lost',
      structureDeva: 'फक्त काही तुकडे उपलब्ध',
      region: 'Historically Kashmir',
      regionDeva: 'पूर्वी काश्मीरमध्ये',
      desc: 'The Brāhmaṇa of the Kaṭha school. The main text is lost. What survives is small fragments, chiefly in Kashmiri manuscripts, which modern scholars have collected (Kāṭhaka-saṅkalana). The famous Kaṭha Upaniṣad belongs to this lineage.',
      descDeva: 'हा कठ शाखेचा ब्राह्मण आहे. मूळ ग्रंथ लुप्त झाला आहे. काश्मीरमधल्या हस्तलिखितांत त्याचे काही तुकडे मिळाले, आणि अभ्यासकांनी ते एकत्र केले. प्रसिद्ध कठ उपनिषद याच परंपरेतले आहे.'
    }
  ],
  sama: [
    {
      name: 'Pañcaviṃśa (Tāṇḍya-mahā) Brāhmaṇa',
      deva: 'पंचविंश (तांड्य महा) ब्राह्मण',
      category: 'Kauthuma / Rāṇāyanīya',
      categoryDeva: 'कौथुम / राणायनीय',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '25 adhyāyas (hence "Pañcaviṃśa" — twenty-five)',
      structureDeva: '२५ अध्याय, म्हणून नाव पंचविंश',
      region: 'Gujarat, Maharashtra, Tamil Nadu',
      regionDeva: 'गुजरात, महाराष्ट्र, तमिळनाडू',
      desc: 'Also known as the Tāṇḍya-mahā-brāhmaṇa. The principal Sāmavedic Brāhmaṇa. It gives the procedure of the sung rites, the Stomas, the Vrātyastoma (admission of outsiders), and the long sacrificial sessions (sattras).',
      descDeva: 'याला तांड्य महाब्राह्मण असेही म्हणतात. हा सामवेदाचा मुख्य ब्राह्मण आहे. यज्ञात सामे कशी गायची, हे तो सांगतो. परंपरेबाहेरच्या लोकांना सामावून घेणारा व्रात्यस्तोम विधी आणि दीर्घकाळ चालणारी सत्रे यांचे वर्णनही त्यात आहे.'
    },
    {
      name: 'Ṣaḍviṃśa Brāhmaṇa',
      deva: 'षड्विंश ब्राह्मण',
      category: 'Kauthuma',
      categoryDeva: 'कौथुम',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '6 adhyāyas — the "twenty-sixth" appendix to the Pañcaviṃśa',
      structureDeva: '६ अध्याय, पंचविंशाची पुरवणी',
      region: 'Gujarat, Maharashtra, Karnataka',
      regionDeva: 'गुजरात, महाराष्ट्र, कर्नाटक',
      desc: 'Literally “the twenty-sixth”, an appendix to the Pañcaviṃśa. Treats additional rites and expiations; its final chapter is the Adbhuta-brāhmaṇa on prodigies and portents.',
      descDeva: 'षड्विंश म्हणजे सव्विसावा. पंचविंश ब्राह्मणाला जोडलेली ही पुरवणी आहे. काही जादा विधी आणि प्रायश्चित्ते त्यात आहेत. भूकंप, उल्का अशा विलक्षण घटनांसाठीचे शांतिविधी शेवटच्या अध्यायात दिले आहेत.'
    },
    {
      name: 'Sāmavidhāna Brāhmaṇa',
      deva: 'सामविधान ब्राह्मण',
      category: 'Kauthuma',
      categoryDeva: 'कौथुम',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '3 prapāṭhakas',
      structureDeva: '३ प्रपाठक',
      region: 'Pan-Sāmavedic',
      regionDeva: 'सर्व सामवेदी परंपरांत',
      desc: 'On the use (vidhāna) of sāman chants for particular ends: which chant is said to help in illness, which to bring rain, which to bring children. In this it stands close to the healing and protective charms of the Atharvaveda.',
      descDeva: 'कोणत्या हेतूसाठी कोणते साम गायचे, हे हा ग्रंथ सांगतो. आजार बरा व्हावा, पाऊस पडावा, मुले व्हावीत, अशा इच्छांसाठी वेगवेगळी सामे दिली आहेत. अथर्ववेदातल्या मंत्रांशी त्याचे बरेच साम्य आहे.'
    },
    {
      name: 'Ārṣeya Brāhmaṇa',
      deva: 'आर्षेय ब्राह्मण',
      category: 'Kauthuma',
      categoryDeva: 'कौथुम',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '3 prapāṭhakas — an index of ṛṣis',
      structureDeva: '३ प्रपाठक, ऋषींची सूची',
      region: 'Pan-Sāmavedic',
      regionDeva: 'सर्व सामवेदी परंपरांत',
      desc: 'A short technical work listing the names of the chants, many of them taken from the ṛṣi (sage) linked with each. The Jaiminīya school has its own parallel Ārṣeya.',
      descDeva: 'सामांची नावे सांगणारा हा छोटा सूचीग्रंथ आहे. अनेक सामांना त्यांच्याशी जोडलेल्या ऋषींचीच नावे आहेत. जैमिनीय शाखेचा असाच एक स्वतंत्र आर्षेय ग्रंथ आहे.'
    },
    {
      name: 'Devatādhyāya Brāhmaṇa',
      deva: 'देवताध्याय ब्राह्मण',
      category: 'Kauthuma',
      categoryDeva: 'कौथुम',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '1 chapter',
      structureDeva: '१ अध्याय',
      region: 'Pan-Sāmavedic',
      regionDeva: 'सर्व सामवेदी परंपरांत',
      desc: 'A single short chapter on the deities to whom the chants belong, on the deities and colours of the metres, and on how the names of the metres are explained.',
      descDeva: 'कोणत्या सामाची देवता कोणती, हे हा छोटा ग्रंथ सांगतो. छंदांच्या देवता, त्यांचे रंग आणि त्यांच्या नावांचे अर्थही त्यात दिले आहेत.'
    },
    {
      name: 'Saṃhitopaniṣad Brāhmaṇa',
      deva: 'संहितोपनिषद् ब्राह्मण',
      category: 'Kauthuma',
      categoryDeva: 'कौथुम',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '5 khaṇḍas',
      structureDeva: '५ खंड',
      region: 'Pan-Sāmavedic',
      regionDeva: 'सर्व सामवेदी परंपरांत',
      desc: 'A brief work on the ways of reciting the Sāmaveda text and what each is said to bring, and on the duties of teacher and pupil.',
      descDeva: 'सामवेदाचा पाठ कोणकोणत्या पद्धतींनी म्हणायचा आणि त्याचे फळ काय, हे हा छोटा ग्रंथ सांगतो. गुरू आणि शिष्य यांनी कसे वागावे, हेही त्यात आहे.'
    },
    {
      name: 'Vaṃśa Brāhmaṇa',
      deva: 'वंश ब्राह्मण',
      category: 'Kauthuma',
      categoryDeva: 'कौथुम',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '1 short chapter — a teacher-lineage',
      structureDeva: '१ छोटा अध्याय, गुरूंची परंपरा',
      region: 'Pan-Sāmavedic',
      regionDeva: 'सर्व सामवेदी परंपरांत',
      desc: 'The “lineage” Brāhmaṇa: a short text listing the chain of teachers through whom the Sāmavedic chants were handed down. The Bṛhadāraṇyaka Upaniṣad has similar lists for its own school.',
      descDeva: 'सामगान कोणत्या गुरूंकडून कोणत्या शिष्यांकडे आले, याची यादी या छोट्या ग्रंथात आहे. बृहदारण्यक उपनिषदातही अशाच याद्या आहेत.'
    },
    {
      name: 'Jaiminīya Brāhmaṇa',
      deva: 'जैमिनीय ब्राह्मण',
      category: 'Jaiminīya / Talavakāra',
      categoryDeva: 'जैमिनीय / तलवकार',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '3 kāṇḍas',
      structureDeva: '३ कांडे',
      region: 'Preserved in Kerala and Tamil Nadu',
      regionDeva: 'केरळ व तमिळनाडूत जतन',
      desc: 'The Brāhmaṇa of the Jaiminīya school, very rich in stories. It holds one of the largest collections of Vedic legends, among them the tales of Cyavana and Sukanyā, Bhṛgu’s vision of the other world, and the dog Saramā and the Paṇis.',
      descDeva: 'हा जैमिनीय शाखेचा ब्राह्मण आहे आणि तो कथांनी भरलेला आहे. च्यवन आणि सुकन्या, भृगूने पाहिलेला परलोक, सरमा कुत्री आणि पणी अशा अनेक जुन्या कथा त्यात मिळतात.'
    }
  ],
  atharva: [
    {
      name: 'Gopatha Brāhmaṇa',
      deva: 'गोपथ ब्राह्मण',
      category: 'Śaunakīya & Paippalāda',
      categoryDeva: 'शौनकीय व पैप्पलाद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: 'Two parts — Pūrva (5 prapāṭhakas) and Uttara (6 prapāṭhakas)',
      structureDeva: '२ भाग, पूर्व (५ प्रपाठक) आणि उत्तर (६ प्रपाठक)',
      region: 'Atharvavedic communities across India',
      regionDeva: 'भारतातल्या अथर्ववेदी परंपरांत',
      desc: 'The only surviving Brāhmaṇa of the Atharvaveda. The Pūrva-bhāga lays out the supremacy of the Atharvan and the Brahman priest (who oversees the whole sacrifice); the Uttara-bhāga gives the technical procedure of the Soma rite from the Atharvan standpoint. Quotes the other three Vedas extensively and is one of the latest of the Brāhmaṇas.',
      descDeva: 'अथर्ववेदाचा हा एकच ब्राह्मण उपलब्ध आहे. पूर्वभागात अथर्ववेदाचे आणि ब्रह्मा या पुरोहिताचे महत्त्व सांगितले आहे. उत्तरभागात सोमयज्ञाचे विधी आहेत. इतर वेदांतली बरीच वाक्ये तो उद्धृत करतो. तो उशिराच्या ब्राह्मणांपैकी एक मानला जातो.'
    }
  ]
};

const PASSAGES_DATA: Record<string, KeySukta[]> = {
  rig: [
    {
      name: 'Opening — Agni the lowest, Viṣṇu the highest',
      nameDeva: 'आरंभ: अग्नी आणि विष्णू',
      citation: 'AB 1.1.1',
      citationDeva: 'ऐतरेय ब्राह्मण १.१.१',
      summary: 'The first sentence of the Aitareya Brāhmaṇa. Agni, the fire close at hand, is the nearest of the gods, and Viṣṇu the furthest; all the other deities stand between them.',
      summaryDeva: 'हे ऐतरेय ब्राह्मणाचे पहिले वाक्य आहे. देवांमध्ये अग्नी सर्वांत जवळचा आणि विष्णू सर्वांत दूरचा आहे. बाकीचे सगळे देव या दोघांच्या मध्ये येतात, असे ते सांगते.',
      verse: {
        deva: 'अग्निर्वै देवानामवमो विष्णुः परमस्तदन्तरेण सर्वा अन्या देवताः ॥',
        trans: 'agnir vai devānām avamo viṣṇuḥ paramas tad antareṇa sarvā anyā devatāḥ ||',
        cite: 'AB 1.1.1'
      }
    },
    {
      name: 'The Śunaḥśepa narrative',
      nameDeva: 'शुनःशेपाची कथा',
      citation: 'AB 7.13–18',
      citationDeva: 'ऐतरेय ब्राह्मण ७.१३–१८',
      summary: 'The childless king Hariścandra asks Varuṇa for a son and promises to offer him in sacrifice. When the time comes, the prince buys a substitute: Śunaḥśepa, a brahmin’s son sold by his father for a hundred cows. Bound to the stake, Śunaḥśepa prays with verses of the Ṛgveda, and his bonds fall away. The story is prescribed for recitation at the Rājasūya, and is one of the early extended narratives in Indic literature.',
      summaryDeva: 'राजा हरिश्चंद्राला मूल नव्हते. ‘मुलगा झाला तर तो तुलाच अर्पण करीन,’ असे वचन त्याने वरुणाला दिले. पुढे त्या राजपुत्राने स्वतःऐवजी बळी देण्यासाठी शुनःशेप नावाच्या मुलाला विकत घेतले. त्याच्या वडिलांनीच त्याला शंभर गाईंसाठी विकले होते. खांबाला बांधलेल्या शुनःशेपाने ऋचा म्हणत देवांची प्रार्थना केली आणि त्याची बंधने गळून पडली. राजसूय यज्ञात ही कथा सांगितली जाते.'
    },
    {
      name: 'The Mahāvrata winter rite',
      nameDeva: 'महाव्रत: वर्षाअखेरचा विधी',
      citation: 'AĀ 1, 5 · PB 5',
      citationDeva: 'ऐतरेय आरण्यक १, ५ · पंचविंश ब्राह्मण ५',
      summary: 'The “Great Vow”, held on the last day but one of a year-long sattra and usually linked with the winter solstice. In the Aitareya school it is explained in the Āraṇyaka rather than the Brāhmaṇa. The Sāmavedic Pañcaviṃśa describes its music, the hotṛ seated on a swing, and a mock contest between an ārya and a śūdra over a hide. Some accounts also include ritual abuse and sexual acts.',
      summaryDeva: 'वर्षभर चालणाऱ्या सत्राच्या अखेरीस महाव्रत हा विधी होई. त्याचा संबंध बहुधा हिवाळ्यातल्या संक्रमणाशी जोडतात. ऐतरेय परंपरेत त्याचे वर्णन आरण्यकात आहे. पंचविंश ब्राह्मणात त्यातले संगीत, झोपाळ्यावर बसलेला ‘होता’ नावाचा पुरोहित आणि कातड्यासाठी आर्य व शूद्र यांची लुटुपुटीची झटापट यांचे वर्णन आहे.'
    },
    {
      name: 'The Rājasūya consecration',
      nameDeva: 'राजसूय अभिषेक',
      citation: 'AB 7.13–8.28',
      citationDeva: 'ऐतरेय ब्राह्मण ७.१३–८.२८',
      summary: 'One of the fullest accounts of royal consecration in Vedic prose. The eighth book describes the king being sprinkled with a mixture of curds, honey, ghee and rain-water, the words spoken over him, and the oath he takes.',
      summaryDeva: 'राजाच्या अभिषेकाचे हे वेदांतल्या सर्वांत सविस्तर वर्णनांपैकी एक आहे. आठव्या पंचिकेत दही, मध, तूप आणि पावसाचे पाणी एकत्र करून राजाला अभिषेक करतात. त्या वेळी म्हणायचे मंत्र आणि राजाने घ्यायची शपथही तिथे दिली आहे.'
    },
    {
      name: 'The Agnihotra exposition',
      nameDeva: 'अग्निहोत्राचे वर्णन',
      citation: 'KB 2',
      citationDeva: 'कौषीतकी ब्राह्मण २',
      summary: 'The Kauṣītaki’s second chapter treats the daily fire-offering, made at evening and morning: tending the fire, heating the milk, pouring the libation, and the thought that the sun and the fire are offered into each other.',
      summaryDeva: 'रोज संध्याकाळी आणि सकाळी करायच्या अग्निहोत्राचे वर्णन या अध्यायात आहे. अग्नी पेटवणे, दूध तापवणे आणि आहुती देणे, असे त्याचे टप्पे आहेत. सूर्य आणि अग्नी एकमेकांत सामावतात, असा विचारही त्यात मांडला आहे.'
    }
  ],
  yajur: [
    {
      name: 'Manu and the fish — the Indic flood',
      nameDeva: 'मनू आणि मासा: महापूर',
      citation: 'ŚB 1.8.1.1–10',
      citationDeva: 'शतपथ ब्राह्मण १.८.१.१–१०',
      summary: 'The earliest surviving Indic flood narrative. A small fish in Manu’s washing-water asks for protection, grows enormous, warns him of the coming deluge, and tows his boat to a northern mountain through the rising waters. It is older than the Mahābhārata and Purāṇic versions, which tell the story in their own ways.',
      summaryDeva: 'ही भारतातली महापुराची सर्वांत जुनी उपलब्ध कथा आहे. मनूच्या हात धुण्याच्या पाण्यात एक छोटा मासा येतो आणि ‘मला वाचव’ म्हणतो. पुढे तो प्रचंड मोठा होतो आणि येणाऱ्या पुराची सूचना देतो. पूर आल्यावर तो मनूची नाव उत्तरेच्या पर्वताकडे ओढून नेतो. महाभारत आणि पुराणांतल्या कथा यानंतरच्या आहेत.',
      verse: {
        deva: 'मनवे ह वै प्रातरवनेग्यमुदकमाजहुर्यथेदं पाणिभ्यामवनेजनायाहरन्त्येवम् ।\nतस्यावनेनिजानस्य मत्स्यः पाणी आपेदे ॥',
        trans: 'manave ha vai prātar avanegyam udakam ājahur yathedaṃ pāṇibhyām avanejanāyāharanty evam |\ntasyāvanenijānasya matsyaḥ pāṇī āpede ||',
        cite: 'ŚB 1.8.1.1'
      }
    },
    {
      name: 'The Aśvamedha — horse sacrifice',
      nameDeva: 'अश्वमेध',
      citation: 'ŚB 13.1–5',
      citationDeva: 'शतपथ ब्राह्मण १३.१–५',
      summary: 'The Śatapatha’s thirteenth kāṇḍa gives one of the fullest accounts of the royal horse sacrifice. A consecrated stallion roams for a year under guard, and the king’s claim follows it. The Brāhmaṇa describes the daily rites kept up meanwhile, the killing of the horse, and the rite in which the chief queen lies beside it, a passage long discussed by commentators and scholars.',
      summaryDeva: 'राजाने करायच्या अश्वमेध यज्ञाचे सविस्तर वर्णन तेराव्या कांडात आहे. एक घोडा वर्षभर पहाऱ्यात मोकळा सोडत. तो जिथे जाई, तिथे राजा आपली सत्ता सांगत असे. शेवटी घोड्याचा बळी दिला जाई आणि पट्टराणी त्याच्याजवळ निजण्याचा विधी करी. या भागावर भाष्यकारांनी आणि अभ्यासकांनी बरीच चर्चा केली आहे.'
    },
    {
      name: 'The Pravargya rite — the gharma pot',
      nameDeva: 'प्रवर्ग्य: तापलेल्या भांड्याचा विधी',
      citation: 'ŚB 14.1–3',
      citationDeva: 'शतपथ ब्राह्मण १४.१–३',
      summary: 'An offering of hot milk in a clay pot heated until it glows. The Śatapatha treats the rite at length and compares the glowing pot with the sun. Still performed in some Nampūtiri lineages of Kerala.',
      summaryDeva: 'मातीचे भांडे लाल होईपर्यंत तापवून त्यात दूध ओततात आणि त्याची आहुती देतात. हे तापलेले भांडे म्हणजे सूर्यच आहे, असे शतपथ सांगते. केरळमधल्या काही नंबुदिरी घराण्यांत हा विधी आजही होतो.'
    },
    {
      name: 'Prajāpati creates the worlds',
      nameDeva: 'प्रजापती आणि सृष्टी',
      citation: 'ŚB 11.1.6',
      citationDeva: 'शतपथ ब्राह्मण ११.१.६',
      summary: 'In the beginning there was only water. From its heat came a golden egg, and from the egg, after a year, came Prajāpati. He spoke three words, bhūḥ, bhuvaḥ, svaḥ, and they became the earth, the mid-air and the sky. The first chapter of the Manusmṛti also tells of water and a golden egg.',
      summaryDeva: 'सुरुवातीला फक्त पाणी होते. त्याच्या तपातून एक सोन्याचे अंडे झाले, आणि वर्षानंतर त्यातून प्रजापती बाहेर आला. त्याने भूः, भुवः आणि स्वः असे तीन शब्द उच्चारले, आणि त्यांतून पृथ्वी, अंतरिक्ष आणि आकाश झाले. मनुस्मृतीच्या पहिल्या अध्यायातही पाणी आणि सोन्याचे अंडे येते.'
    },
    {
      name: 'The Agnicayana fire-altar',
      nameDeva: 'अग्निचयन: वेदीची रचना',
      citation: 'ŚB 6–10',
      citationDeva: 'शतपथ ब्राह्मण ६–१०',
      summary: 'Five books on the building of the great fire-altar, often shaped like a bird. Its bricks are laid in five layers with mantras, and the text matches them with days, metres and parts of the body. The 10,800 “space-filling” bricks stand for the 10,800 muhūrtas of the year. One of the most elaborate procedures in the Brāhmaṇas.',
      summaryDeva: 'मोठी अग्निवेदी कशी रचायची, हे पाच कांडांत सांगितले आहे. ती बहुधा पक्ष्याच्या आकाराची असते आणि विटांचे पाच थर मंत्र म्हणत रचतात. त्यातल्या १०,८०० विटा वर्षातल्या १०,८०० मुहूर्तांसाठी आहेत, असे ग्रंथ सांगतो.'
    },
    {
      name: 'Yājñavalkya on the self',
      nameDeva: 'याज्ञवल्क्य आणि आत्मा',
      citation: 'ŚB 14.7 (= BĀU 4)',
      citationDeva: 'शतपथ ब्राह्मण १४.७ (= बृहदारण्यक ४)',
      summary: 'The last chapters of the Śatapatha are the Bṛhadāraṇyaka Upaniṣad, where the talk of ritual turns to the self. Here are Yājñavalkya in the court of Janaka, the dialogue with Maitreyī, and the words “neti, neti”.',
      summaryDeva: 'शतपथाचे शेवटचे अध्याय म्हणजेच बृहदारण्यक उपनिषद. इथे यज्ञाची चर्चा मागे पडते आणि आत्म्याची चर्चा सुरू होते. जनकाच्या सभेतले याज्ञवल्क्य, मैत्रेयीशी त्यांचा संवाद आणि ‘नेति, नेति’ हे शब्द इथेच येतात.'
    }
  ],
  sama: [
    {
      name: 'The Vrātyastoma — readmission of outsiders',
      nameDeva: 'व्रात्यस्तोम: बाहेरच्यांना सामावणे',
      citation: 'PB 17.1–4',
      citationDeva: 'पञ्चविंश ब्राह्मण १७.१–४',
      summary: 'The Pañcaviṃśa’s seventeenth book gives the rite by which Vrātyas, people living outside the Vedic ritual order, are admitted or taken back into it. It shows that the boundary could be crossed.',
      summaryDeva: 'व्रात्य म्हणजे वैदिक विधींच्या चौकटीबाहेर राहणारे लोक. त्यांना त्या परंपरेत घेण्याचा विधी सतराव्या अध्यायात दिला आहे. बाहेरच्या लोकांनाही या परंपरेत येता येत होते, हे यावरून दिसते.'
    },
    {
      name: 'Cyavana and Sukanyā',
      nameDeva: 'च्यवन आणि सुकन्या',
      citation: 'JB 3.120–129',
      citationDeva: 'जैमिनीय ब्राह्मण ३.१२०–१२९',
      summary: 'One of the Jaiminīya’s best-known stories. The aged sage Cyavana is pelted with dung and clods by the young men of Śaryāta’s people. To make amends, Śaryāta gives him his daughter Sukanyā in marriage; she stays loyal, and the Aśvins restore his youth. In the Mahābhārata’s version it is Sukanyā herself who pierces his eyes, taking him for an ant-hill.',
      summaryDeva: 'म्हाताऱ्या च्यवन ऋषींना शर्यात राजाच्या लोकांपैकी काही तरुणांनी शेण आणि ढेकळे मारली. भरपाई म्हणून राजाने आपली मुलगी सुकन्या त्यांना दिली. ती त्यांच्याशी एकनिष्ठ राहिली, आणि अश्विनीकुमारांनी त्यांना पुन्हा तरुण केले. महाभारतात मात्र च्यवनांच्या अंगावर वारूळ वाढलेले असते, आणि आत ऋषी आहेत हे न कळल्याने सुकन्याच काट्याने त्यांचे डोळे टोचते.'
    },
    {
      name: 'Bhṛgu’s vision of the world to come',
      nameDeva: 'भृगूने पाहिलेला परलोक',
      citation: 'JB 1.42–44',
      citationDeva: 'जैमिनीय ब्राह्मण १.४२–४४',
      summary: 'Bhṛgu, proud of his learning, is sent by his father Varuṇa to see the other world. He sees people cutting up and eating other people, some of whom scream while others are silent. Varuṇa explains that these are the trees, animals and grains that people consumed here without the proper offering. It is one of the early Indic stories in which a deed returns to the doer.',
      summaryDeva: 'भृगूला आपल्या ज्ञानाचा गर्व झाला होता. त्याच्या वडिलांनी, म्हणजे वरुणाने, त्याला परलोक पाहायला पाठवले. तिथे माणसे माणसांना कापून खाताना त्याने पाहिली. वरुण म्हणाला, ‘इथे ज्यांनी योग्य आहुती न देता झाडे तोडली, प्राणी आणि धान्य खाल्ले, त्यांना तिथे तीच झाडे, तेच प्राणी आणि तेच धान्य माणसांच्या रूपात खातात.’ कर्माचे फळ सांगणाऱ्या जुन्या कथांपैकी ही एक आहे.'
    },
    {
      name: 'The long sacrificial sessions (sattras)',
      nameDeva: 'सत्र: दीर्घकाळ चालणारे यज्ञ',
      citation: 'PB 4–5, 23–25',
      citationDeva: 'पंचविंश ब्राह्मण ४–५, २३–२५',
      summary: 'Long sessions lasting from twelve days to a year, and in the text even a thousand years. There is no separate patron: the priests themselves are the sacrificers and share the fruit. The Pañcaviṃśa gives the plan day by day.',
      summaryDeva: 'सत्र म्हणजे बारा दिवसांपासून वर्षभरापर्यंत चालणारा यज्ञ. ग्रंथात तर हजार वर्षांच्या सत्राचाही उल्लेख आहे. त्यात वेगळा यजमान नसतो. सगळे पुरोहितच यजमान असतात आणि फळ वाटून घेतात. कोणत्या दिवशी काय करायचे, हे पंचविंश ब्राह्मण सांगतो.'
    },
    {
      name: 'The Stomas and their architecture',
      nameDeva: 'स्तोम आणि त्यांची रचना',
      citation: 'PB 2–3',
      citationDeva: 'पंचविंश ब्राह्मण २–३',
      summary: 'On the Stomas, the numbered patterns (9, 15, 17, 21, 27, 33 and more) in which a few verses are repeated to make up a chant of fixed length. The text sets out the order of the repetitions for each.',
      summaryDeva: 'स्तोम म्हणजे ठरलेल्या संख्येत ऋचा पुन्हा पुन्हा गाण्याची रचना. मोजक्याच ऋचा अशा प्रकारे पुन्हा पुन्हा गातात, की त्यांची एकूण संख्या ९, १५, १७, २१, २७ किंवा ३३ होते. कोणती ऋचा कधी आणि किती वेळा म्हणायची, हे इथे दिले आहे.'
    }
  ],
  atharva: [
    {
      name: 'Supremacy of the Brahman priest',
      nameDeva: 'ब्रह्मा पुरोहिताचे महत्त्व',
      citation: 'GB Pūrva 3',
      citationDeva: 'गोपथ ब्राह्मण पूर्व ३',
      summary: 'The Gopatha’s argument for the Atharvaveda. The Brahman priest watches the whole sacrifice in silence and corrects the mistakes of the other three. The Gopatha says that he should therefore know the Atharvaveda, and it ranks that Veda and its priest above the rest.',
      summaryDeva: 'चार पुरोहितांपैकी ब्रह्मा गप्प बसून सगळ्या यज्ञावर लक्ष ठेवतो आणि इतर तिघांच्या चुका सुधारतो. म्हणून त्याला अथर्ववेद यायलाच हवा, असे गोपथ सांगतो. यावरून तो अथर्ववेद सर्वांत श्रेष्ठ ठरवतो. हे त्या वेदाच्या परंपरेचे स्वतःचे मत आहे.'
    },
    {
      name: 'On the syllable Aum',
      nameDeva: 'ॐ या अक्षराविषयी',
      citation: 'GB Pūrva 1.16–24',
      citationDeva: 'गोपथ ब्राह्मण पूर्व १.१६–२४',
      summary: 'A long passage on the syllable Aum, its sounds and their links with the Vedas and the worlds, set out as a series of questions and answers. One of the more detailed treatments of Aum in the Brāhmaṇas; the Māṇḍūkya Upaniṣad takes up the same syllable in twelve short passages.',
      summaryDeva: 'ॐ या अक्षरातले ध्वनी कोणते, आणि त्यांचा वेदांशी व लोकांशी काय संबंध आहे, हे इथे प्रश्नोत्तरांतून सांगितले आहे. मांडूक्य उपनिषदही याच अक्षराविषयी आहे, पण ते फक्त बारा मंत्रांचे आहे.'
    },
    {
      name: 'Pairs of Savitṛ and Sāvitrī',
      nameDeva: 'सविता आणि सावित्री यांच्या जोड्या',
      citation: 'GB Pūrva 1.32–37',
      citationDeva: 'गोपथ ब्राह्मण पूर्व १.३२–३७',
      summary: 'Maitreya learns from Maudgalya what the Gāyatrī (Sāvitrī) verse means. Savitṛ and Sāvitrī are explained as pairs that belong together: mind and speech, fire and earth, wind and mid-air, sun and sky, and so on through twelve pairs.',
      summaryDeva: 'गायत्री मंत्राचा अर्थ मैत्रेय हे मौद्गल्यांकडून शिकतात. सविता आणि सावित्री म्हणजे एकमेकांशिवाय राहू न शकणाऱ्या जोड्या आहेत, असे मौद्गल्य सांगतात. मन आणि वाणी, अग्नी आणि पृथ्वी, वारा आणि अंतरिक्ष, अशा बारा जोड्या ते सांगतात.'
    },
    {
      name: 'The Soma rite from the Atharvan angle',
      nameDeva: 'अथर्ववेदाच्या दृष्टीने सोमयज्ञ',
      citation: 'GB Uttara 1–6',
      citationDeva: 'गोपथ ब्राह्मण उत्तर १–६',
      summary: 'The Uttara-bhāga goes through the Vedic Soma sacrifice from the Atharvan point of view. It pays special attention to the duties of the Brahman priest and to the mending of ritual mistakes.',
      summaryDeva: 'उत्तरभागात सोमयज्ञाचे विधी अथर्ववेदाच्या दृष्टीने समजावले आहेत. ब्रह्मा पुरोहिताची कामे आणि विधीत चूक झाल्यास करायचे उपाय, यांकडे त्यात विशेष लक्ष दिले आहे.'
    },
    {
      name: 'Quotations from the other three Vedas',
      nameDeva: 'इतर वेदांतली वाक्ये',
      citation: 'GB Pūrva 2 · Uttara 5',
      citationDeva: 'गोपथ ब्राह्मण पूर्व २ · उत्तर ५',
      summary: 'The Gopatha borrows heavily, quoting verses and explanations from the other Vedas and their Brāhmaṇas. It knows those Vedas as settled collections and places the Atharvaveda beside and above them. Most scholars therefore count it among the latest of the Brāhmaṇas.',
      summaryDeva: 'गोपथ ब्राह्मणात इतर वेदांतली आणि त्यांच्या ब्राह्मणांतली बरीच वाक्ये घेतली आहेत. ते वेद त्या वेळी पूर्ण झालेले होते, असे त्यातून दिसते. म्हणून बहुतेक अभ्यासक गोपथाला उशिराच्या ब्राह्मणांत धरतात.'
    }
  ]
};

const ARANYAKAS_DATA: Record<string, Shakha[]> = {
  rig: [
    {
      name: 'Aitareya Āraṇyaka',
      deva: 'ऐतरेय आरण्यक',
      category: 'Śākala recension',
      categoryDeva: 'शाकल शाखा',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '5 āraṇyakas (books), 18 chapters in total',
      structureDeva: '५ आरण्यके, एकूण १८ अध्याय',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The principal Rigvedic Āraṇyaka. Opens with the Mahāvrata rite, held near the close of the year-long sacrifice, and moves through meditations on speech (vāc) and breath (prāṇa). The Aitareya Upaniṣad stands in its second book, not at its end.',
      descDeva: 'हे ऋग्वेदाचे मुख्य आरण्यक आहे. वर्षभराच्या सत्राच्या अखेरीस होणाऱ्या महाव्रत विधीपासून ते सुरू होते. पुढे वाणी आणि प्राण यांच्यावरचे चिंतन येते. ऐतरेय उपनिषद याच्या दुसऱ्या भागातच आहे.'
    },
    {
      name: 'Kauṣītaki / Śāṅkhāyana Āraṇyaka',
      deva: 'कौषीतकी / शांखायन आरण्यक',
      category: 'Bāṣkala / Śāṅkhāyana recension',
      categoryDeva: 'बाष्कल / शांखायन शाखा',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '15 adhyāyas (chapters 3–6 form the Kauṣītaki Upaniṣad)',
      structureDeva: '१५ अध्याय (३ ते ६ म्हणजे कौषीतकी उपनिषद)',
      region: 'Surviving in manuscripts and limited recitation',
      regionDeva: 'हस्तलिखिते आणि मर्यादित पठण',
      desc: 'Fifteen chapters, of which the third through sixth form the Kauṣītaki Upaniṣad. The first two deal with the Mahāvrata. In the Upaniṣad part comes the teaching that all the gods return into the wind, and all the senses into the breath.',
      descDeva: 'याचे पंधरा अध्याय आहेत. पहिले दोन महाव्रत विधीविषयी आहेत, आणि तिसरा ते सहावा मिळून कौषीतकी उपनिषद होते. सगळे देव शेवटी वाऱ्यात आणि सगळी इंद्रिये प्राणात विलीन होतात, हा विचार त्यात येतो.'
    }
  ],
  yajur: [
    {
      name: 'Bṛhad-āraṇyaka',
      deva: 'बृहदारण्यक',
      category: 'Śukla Yajurveda',
      categoryDeva: 'शुक्ल यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '6 chapters, part of the final kāṇḍa of the Śatapatha (= Bṛhad-āraṇyaka Upaniṣad)',
      structureDeva: '६ अध्याय, शतपथाच्या शेवटच्या कांडाचा भाग',
      region: 'North & Central India (Mādhyandina), South & East (Kāṇva)',
      regionDeva: 'उत्तर व मध्य भारत (माध्यंदिन), दक्षिण व पूर्व (काण्व)',
      desc: 'In the Śukla Yajurveda the Āraṇyaka and the Upaniṣad are the same text. The last six chapters of the Śatapatha Brāhmaṇa form the Bṛhad-āraṇyaka Upaniṣad. Here are Yājñavalkya in the court of Janaka, the dialogue with Maitreyī, and the words “neti, neti”.',
      descDeva: 'शुक्ल यजुर्वेदात आरण्यक आणि उपनिषद हा एकच ग्रंथ आहे. शतपथ ब्राह्मणाचे शेवटचे सहा अध्याय म्हणजेच बृहदारण्यक उपनिषद. जनकाच्या सभेतले याज्ञवल्क्य, मैत्रेयीशी त्यांचा संवाद आणि ‘नेति, नेति’ हे शब्द यातच आहेत.'
    },
    {
      name: 'Taittirīya Āraṇyaka',
      deva: 'तैत्तिरीय आरण्यक',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '10 prapāṭhakas',
      structureDeva: '१० प्रपाठक',
      region: 'South India',
      regionDeva: 'दक्षिण भारत',
      desc: 'The Āraṇyaka of the Taittirīya school, in ten prapāṭhakas. Its seventh, eighth and ninth are the Taittirīya Upaniṣad; its tenth is the Mahānārāyaṇa Upaniṣad, the source of many often-recited Vedic prayers (Medhā-sūkta, Nārāyaṇa-anuvāka). The first six are the Āraṇyaka proper.',
      descDeva: 'हे तैत्तिरीय शाखेचे आरण्यक आहे. त्यातला सातवा, आठवा आणि नववा प्रपाठक म्हणजे तैत्तिरीय उपनिषद, आणि दहावा म्हणजे महानारायण उपनिषद. मेधासूक्तासारख्या नेहमी म्हटल्या जाणाऱ्या अनेक प्रार्थना त्यातूनच आल्या आहेत.'
    },
    {
      name: 'Maitrāyaṇī Āraṇyaka',
      deva: 'मैत्रायणी आरण्यक',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: 'No separate Āraṇyaka text; Maitrāyaṇī Upaniṣad descends from this lineage',
      structureDeva: 'स्वतंत्र ग्रंथ नाही, मैत्रायणी उपनिषद याच परंपरेतले',
      region: 'Western Maharashtra, Gujarat',
      regionDeva: 'पश्चिम महाराष्ट्र, गुजरात',
      desc: 'As with its Brāhmaṇa, the Maitrāyaṇī school does not preserve a separate Āraṇyaka text. The Maitrāyaṇī (Maitrī) Upaniṣad, a late Upaniṣad in seven prapāṭhakas, belongs to this lineage.',
      descDeva: 'मैत्रायणी शाखेचा वेगळा ब्राह्मण ग्रंथ नाही, तसेच वेगळे आरण्यकही नाही. सात प्रपाठकांचे मैत्रायणी (मैत्री) उपनिषद मात्र याच परंपरेतले आहे. ते बरेच उशिराचे मानले जाते.'
    },
    {
      name: 'Kāṭhaka Āraṇyaka',
      deva: 'काठक आरण्यक',
      category: 'Kṛṣṇa Yajurveda',
      categoryDeva: 'कृष्ण यजुर्वेद',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: 'Fragments only',
      structureDeva: 'फक्त काही भाग उपलब्ध',
      region: 'Historically Kashmir',
      regionDeva: 'पूर्वी काश्मीरमध्ये',
      desc: 'Survives only in part, through manuscripts from Kashmir that deal chiefly with the Pravargya rite. The Kaṭha Upaniṣad, with its dialogue of Naciketas and Yama, belongs to the same school.',
      descDeva: 'या आरण्यकाचा काही भागच टिकला आहे. तो काश्मीरमधल्या हस्तलिखितांत मिळाला आणि मुख्यतः प्रवर्ग्य विधीविषयी आहे. नचिकेत आणि यम यांचा संवाद असलेले कठ उपनिषद याच शाखेचे आहे.'
    }
  ],
  sama: [
    {
      name: 'Talavakāra Āraṇyaka (Jaiminīya Upaniṣad Brāhmaṇa)',
      deva: 'तलवकार आरण्यक (जैमिनीय उपनिषद ब्राह्मण)',
      category: 'Jaiminīya / Talavakāra',
      categoryDeva: 'जैमिनीय / तलवकार',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '4 adhyāyas (the Kena Upaniṣad is part of the fourth)',
      structureDeva: '४ अध्याय (केन उपनिषद चौथ्यात आहे)',
      region: 'Preserved in Kerala and Tamil Nadu',
      regionDeva: 'केरळ व तमिळनाडूत जतन',
      desc: 'The Sāmaveda’s only clearly preserved Āraṇyaka. The Kena Upaniṣad, a short dialogue on what lies behind the senses, is part of its fourth chapter. The other chapters give Sāmavedic meditations: on Aum as Udgītha, and on the links between breath, chant and the world.',
      descDeva: 'सामवेदाचे निश्चितपणे उपलब्ध असलेले हे एकच आरण्यक आहे. इंद्रियांमागे कोणती शक्ती आहे, हे विचारणारे केन उपनिषद याच्या चौथ्या अध्यायात आहे. इतर अध्यायांत ॐ, प्राण आणि सामगान यांच्यावरचे चिंतन आहे.'
    },
    {
      name: 'Chāndogya Āraṇyaka',
      deva: 'छान्दोग्य आरण्यक',
      category: 'Kauthuma / Rāṇāyanīya',
      categoryDeva: 'कौथुम / राणायनीय',
      status: 'Partially Extant',
      statusDeva: 'अंशतः उपलब्ध',
      structure: 'Not a separate text, part of the Chāndogya Brāhmaṇa',
      structureDeva: 'वेगळा ग्रंथ नाही, छान्दोग्य ब्राह्मणाचाच भाग',
      region: 'Pan-Sāmavedic (Kauthuma line)',
      regionDeva: 'सर्व कौथुम परंपरांत',
      desc: 'The Kauthuma and Rāṇāyanīya line has no independent Āraṇyaka book. The opening of the Chāndogya Upaniṣad, which reflects on the inner meaning of Aum and the udgītha, does the work of one. The first two prapāṭhakas of the Chāndogya Brāhmaṇa (the Mantra-brāhmaṇa) are mainly for domestic rites.',
      descDeva: 'कौथुम आणि राणायनीय परंपरेत वेगळे आरण्यक नाही. छान्दोग्य उपनिषदाच्या सुरुवातीला ॐ आणि उद्गीथ यांच्या अर्थाचे चिंतन येते, तेच आरण्यकाची जागा घेते. छान्दोग्य ब्राह्मणाचे पहिले दोन प्रपाठक मात्र घरगुती विधींसाठी आहेत.'
    }
  ],
  atharva: [
    {
      name: 'No surviving Āraṇyaka',
      deva: 'आरण्यक उपलब्ध नाही',
      category: 'All Atharvavedic recensions',
      categoryDeva: 'सर्व अथर्ववेदी शाखा',
      status: 'None known',
      statusDeva: 'उपलब्ध नाही',
      structure: 'No independent Āraṇyaka in any surviving Atharvavedic line',
      structureDeva: 'कोणत्याही शाखेत स्वतंत्र आरण्यक नाही',
      region: '—',
      regionDeva: '—',
      desc: 'Alone among the four, the Atharvaveda has no surviving independent Āraṇyaka. Reflection of that kind is found in the Gopatha Brāhmaṇa and in its three well-known Upaniṣads (Muṇḍaka, Māṇḍūkya, Praśna).',
      descDeva: 'चार वेदांपैकी फक्त अथर्ववेदाचे स्वतंत्र आरण्यक उपलब्ध नाही. तसे चिंतन गोपथ ब्राह्मणात आणि मुंडक, मांडूक्य व प्रश्न या उपनिषदांत मिळते.'
    }
  ]
};

const ARANYAKA_PASSAGES_DATA: Record<string, KeySukta[]> = {
  rig: [
    {
      name: 'The Mahāvrata in the forest',
      nameDeva: 'अरण्यात अभ्यासायचे महाव्रत',
      citation: 'AĀ 1.1–5',
      citationDeva: 'ऐतरेय आरण्यक १.१–५',
      summary: 'The Mahāvrata, a public rite held near the close of the year-long sacrifice, is here explained for those who study it away from the village. The chants and acts of the rite are matched with speech, breath and the parts of the body.',
      summaryDeva: 'वर्षभराच्या सत्राच्या अखेरीस होणारा महाव्रत विधी इथे गावाबाहेर राहून अभ्यास करणाऱ्यांसाठी समजावला आहे. विधीतली स्तोत्रे आणि कृती यांचा वाणी, प्राण आणि शरीराचे अवयव यांच्याशी संबंध जोडला आहे.'
    },
    {
      name: 'Vāc: speech as the rope',
      nameDeva: 'वाणीची दोरी',
      citation: 'AĀ 2.1.6',
      citationDeva: 'ऐतरेय आरण्यक २.१.६',
      summary: 'A short meditation on speech. Speech is a rope and names are its knots; with speech and names everything is tied together, for everything has a name and is called by it.',
      summaryDeva: 'वाणी ही दोरी आहे आणि नावे म्हणजे तिच्या गाठी, असे इथे म्हटले आहे. प्रत्येक वस्तूला नाव असते आणि आपण तिला नावानेच हाक मारतो. म्हणून वाणीच्या या दोरीने सगळे काही एकत्र बांधले आहे.'
    },
    {
      name: 'Prāṇa-vidyā — breath as the supreme',
      nameDeva: 'प्राणविद्या: प्राण सर्वांत श्रेष्ठ',
      citation: 'AĀ 2.1–3',
      citationDeva: 'ऐतरेय आरण्यक २.१–३',
      summary: 'The contest of the powers: speech, sight, hearing, mind and breath try to find out which of them is greatest by leaving the body in turn. The body goes on without each of the others, but when breath leaves, it falls. The Chāndogya and the Bṛhad-āraṇyaka tell the same story.',
      summaryDeva: 'वाणी, डोळे, कान, मन आणि प्राण यांच्यात ‘सर्वांत मोठा कोण?’ असा वाद होतो. ते एकेक करून शरीरातून निघून जातात. बाकीचे गेले तरी शरीर चालते, पण प्राण जाताच ते कोसळते. हीच कथा छान्दोग्य आणि बृहदारण्यक उपनिषदांतही आहे.'
    },
    {
      name: 'The hidden meaning of the Saṃhitā',
      nameDeva: 'संहिता म्हणजे जोडणी',
      citation: 'AĀ 3',
      citationDeva: 'ऐतरेय आरण्यक ३',
      summary: 'A short book on the hidden meaning of saṃhitā, the joining of words in recitation. The first word is the earth, the next is the sky, and what joins them is the wind. The same pattern is then found in other pairs. An early piece of Indian thinking about language.',
      summaryDeva: 'संहिता म्हणजे पठणात शब्द एकमेकांना जोडणे. या जोडणीत पहिला शब्द म्हणजे पृथ्वी, पुढचा म्हणजे आकाश आणि त्यांना जोडणारा वारा, असे इथे म्हटले आहे. अशाच इतर जोड्याही दिल्या आहेत. भाषेविषयी केलेल्या जुन्या विचारांपैकी हा एक आहे.'
    },
    {
      name: 'The gods return into the wind',
      nameDeva: 'सगळे देव वाऱ्यात विलीन होतात',
      citation: 'Kauṣ. Up. 2.12 (= Kauṣ. Ā 4.12)',
      citationDeva: 'कौषीतकी उपनिषद २.१२ (= आरण्यक ४.१२)',
      summary: 'Called daiva parimara, “the dying round of the gods”. When fire, sun, moon and lightning go out, their light passes on and at last enters the wind. In the body, speech, sight, hearing and mind enter the breath in the same way. The Chāndogya teaches a similar idea as the Saṃvarga-vidyā, “the gatherer-in”.',
      summaryDeva: 'अग्नी, सूर्य, चंद्र आणि वीज मावळतात, तेव्हा त्यांचे तेज शेवटी वाऱ्यात जाते. शरीरात वाणी, डोळे, कान आणि मन शेवटी प्राणात जातात. म्हणजे बाहेर वारा आणि आत प्राण, हेच सर्वांचा आधार आहेत. छान्दोग्य उपनिषदात असाच विचार ‘संवर्गविद्या’ या नावाने येतो.'
    }
  ],
  yajur: [
    {
      name: 'Mahānārāyaṇa — the long invocation',
      nameDeva: 'महानारायण: प्रार्थनांचा संग्रह',
      citation: 'TĀ 10',
      citationDeva: 'तैत्तिरीय आरण्यक १०',
      summary: 'The tenth and final prapāṭhaka of the Taittirīya Āraṇyaka is itself the Mahānārāyaṇa Upaniṣad. It is a long collection of prayers, among them the Nārāyaṇa-anuvāka and the Medhā-sūkta (prayer for understanding). Several are still used in daily worship, especially in south India.',
      summaryDeva: 'तैत्तिरीय आरण्यकाचा दहावा, म्हणजे शेवटचा प्रपाठक हेच महानारायण उपनिषद आहे. तो प्रार्थनांचा मोठा संग्रह आहे. नारायण अनुवाक आणि बुद्धीसाठीचे मेधासूक्त त्यातच आहेत. त्यांपैकी अनेक प्रार्थना आजही रोजच्या पूजेत म्हणतात, विशेषतः दक्षिण भारतात.',
      verse: {
        deva: 'अम्भस्यपारे भुवनस्य मध्ये नाकस्य पृष्ठे महतो महीयान् ।\nशुक्रेण ज्योतीꣳषि समनुप्रविष्टः प्रजापतिश्चरति गर्भे अन्तः ॥',
        trans: 'ambhasy apāre bhuvanasya madhye nākasya pṛṣṭhe mahato mahīyān |\nśukreṇa jyotīṃṣi samanupraviṣṭaḥ prajāpatiś carati garbhe antaḥ ||',
        cite: 'TĀ 10.1.1'
      }
    },
    {
      name: 'The Aruṇa-ketuka altar',
      nameDeva: 'अरुणकेतुक अग्नी',
      citation: 'TĀ 1',
      citationDeva: 'तैत्तिरीय आरण्यक १',
      summary: 'The first chapter, on the Āruṇaketuka fire, an altar in which water takes the place of bricks. It gives the mantras and the rules for the rite. The chapter is still widely recited in south India as the Aruṇa-praśna, in worship of the sun.',
      summaryDeva: 'अरुणकेतुक नावाच्या अग्निवेदीचे वर्णन पहिल्या प्रपाठकात आहे. या वेदीत विटांच्या जागी पाणी वापरतात. विधीचे मंत्र आणि नियम इथे दिले आहेत. दक्षिण भारतात सूर्याच्या उपासनेत हा भाग ‘अरुणप्रश्न’ म्हणून आजही म्हणतात.'
    },
    {
      name: 'The Cāturhotra formulas',
      nameDeva: 'चातुर्होत्र मंत्र',
      citation: 'TĀ 3',
      citationDeva: 'तैत्तिरीय आरण्यक ३',
      summary: 'Short formulas that match the parts of the sacrifice with the powers of a person: thought is the ladle, the mind is the ghee, speech is the altar. They let the rite be seen within oneself. The Puruṣa-sūkta also appears in this chapter.',
      summaryDeva: 'यज्ञातल्या वस्तू आणि माणसाच्या आतल्या शक्ती यांची जोडी लावणारे छोटे मंत्र इथे आहेत. विचार म्हणजे पळी, चित्त म्हणजे तूप आणि वाणी म्हणजे वेदी, असे ते सांगतात. त्यामुळे यज्ञ स्वतःच्या आतही पाहता येतो. पुरुषसूक्तही याच प्रपाठकात येते.'
    },
    {
      name: 'Pravargya: mantras and explanation',
      nameDeva: 'प्रवर्ग्य: मंत्र आणि अर्थ',
      citation: 'TĀ 4–5',
      citationDeva: 'तैत्तिरीय आरण्यक ४–५',
      summary: 'The fourth chapter gives the mantras of the Pravargya, the offering of hot milk in a glowing pot, and the fifth explains them. In the story told there, the sacrifice has lost its head, and the Pravargya is the head set back in place.',
      summaryDeva: 'तापलेल्या भांड्यातल्या दुधाची आहुती म्हणजे प्रवर्ग्य. चौथ्या प्रपाठकात त्याचे मंत्र आहेत आणि पाचव्यात त्यांचा अर्थ आहे. एका कथेत यज्ञाचे डोके तुटते, आणि प्रवर्ग्य म्हणजे ते पुन्हा बसवलेले डोके, असे सांगितले आहे.'
    },
    {
      name: 'The cosmic horse',
      nameDeva: 'विश्वरूपी घोडा',
      citation: 'Bṛh. Ā 1.1 (= ŚB 10.6.4)',
      citationDeva: 'बृहदारण्यक १.१ (= शतपथ १०.६.४)',
      summary: 'The opening of the Bṛhad-āraṇyaka. The horse of the Aśvamedha is seen as the universe itself: its head the dawn, its eye the sun, its breath the wind, its body the year, its back the heavens. A great public rite becomes something to think upon.',
      summaryDeva: 'बृहदारण्यकाची सुरुवात इथून होते. अश्वमेधाचा घोडा म्हणजे सगळे विश्वच आहे, असे मानून चिंतन करायचे असते. पहाट हे त्याचे डोके, सूर्य हा डोळा, वारा हा श्वास, वर्ष हे शरीर आणि आकाश ही त्याची पाठ आहे.',
      verse: {
        deva: 'ॐ उषा वा अश्वस्य मेध्यस्य शिरः । सूर्यश्चक्षुर्वातः प्राणो व्यात्तमग्निर्वैश्वानरः ॥',
        trans: 'oṃ uṣā vā aśvasya medhyasya śiraḥ | sūryaś cakṣur vātaḥ prāṇo vyāttam agnir vaiśvānaraḥ ||',
        cite: 'Bṛh. Ā 1.1.1'
      }
    }
  ],
  sama: [
    {
      name: 'Aum as Udgītha',
      nameDeva: 'ॐ म्हणजेच उद्गीथ',
      citation: 'JUB 1.1',
      citationDeva: 'जैमिनीय उपनिषद ब्राह्मण १.१',
      summary: 'The Talavakāra opens with the syllable Aum. Prajāpati draws the essence out of the three Vedas and the three worlds, but one syllable he cannot press any further: Aum. The Chāndogya also begins with Aum as the Udgītha, the main part of the chant.',
      summaryDeva: 'तलवकार आरण्यक ॐ या अक्षरापासून सुरू होते. प्रजापती तिन्ही वेदांचा रस काढतो, पण ॐ या एका अक्षराचा रस त्याला काढता येत नाही, कारण तेच सर्वांचा रस आहे. छान्दोग्य उपनिषदाच्या सुरुवातीलाही ॐ म्हणजेच उद्गीथ, म्हणजे सामगानाचा मुख्य भाग, असे म्हटले आहे.'
    },
    {
      name: 'The inner singer',
      nameDeva: 'आतला गायक',
      citation: 'JUB 1.45–60',
      citationDeva: 'जैमिनीय उपनिषद ब्राह्मण १.४५–६०',
      summary: 'Meditations that move from the singer at the rite to the powers within a person. Breath, speech and mind are matched with the parts of the chant, so that the udgātṛ, the priest who sings, is seen as breath itself.',
      summaryDeva: 'यज्ञात गाणाऱ्या उद्गात्यापासून हे चिंतन सुरू होते आणि माणसाच्या आतल्या शक्तींकडे वळते. प्राण, वाणी आणि मन यांची सामगानाच्या भागांशी जोडी लावली आहे. खरा गायक आपल्यातला प्राणच आहे, असे ते सुचवते.'
    },
    {
      name: 'Kena — "by whom is the mind sent?"',
      nameDeva: 'केन: ‘कोणाच्या प्रेरणेने?’',
      citation: 'JUB 4.18–21 (= Kena Upaniṣad)',
      citationDeva: 'जैमिनीय उपनिषद ब्राह्मण ४.१८–२१ (= केन उपनिषद)',
      summary: 'The Kena Upaniṣad is part of the fourth chapter of the Talavakāra Āraṇyaka. It opens with the question “by whom is the mind sent forth?” and answers that there is something behind the mind which the mind itself cannot grasp.',
      summaryDeva: 'केन उपनिषद हा तलवकार आरण्यकाच्या चौथ्या अध्यायाचा भाग आहे. ‘मन कोणाच्या प्रेरणेने धावते?’ या प्रश्नाने ते सुरू होते. मनामागे जे आहे ते मनाला पकडता येत नाही, असे त्याचे उत्तर आहे.'
    }
  ],
  atharva: [
    {
      name: 'A canon without an Āraṇyaka',
      nameDeva: 'आरण्यक नसलेला वेद',
      citation: '—',
      citationDeva: '—',
      summary: 'The Atharvaveda is the only one of the four for which no Āraṇyaka has come down to us. On one side stands the Gopatha Brāhmaṇa, on the other the Muṇḍaka, Māṇḍūkya and Praśna Upaniṣads. Whether there never was one, or it was lost, cannot be said with certainty.',
      summaryDeva: 'चार वेदांपैकी फक्त अथर्ववेदाचे आरण्यक आपल्यापर्यंत आलेले नाही. गोपथ ब्राह्मणानंतर थेट मुंडक, मांडूक्य व प्रश्न ही उपनिषदे येतात. आरण्यक मुळातच नव्हते की ते हरवले, हे नक्की सांगता येत नाही.'
    }
  ]
};

const UPANISHADS_DATA: Record<string, Shakha[]> = {
  rig: [
    {
      name: 'Aitareya Upaniṣad',
      deva: 'ऐतरेय उपनिषद्',
      category: 'Śākala recension (AĀ 2.4–6)',
      categoryDeva: 'शाकल शाखा (ऐतरेय आरण्यक २.४–६)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '3 chapters · 33 verses',
      structureDeva: '३ अध्याय, ३३ मंत्र',
      region: 'Pan-Indian; one of the ten mukhya Upaniṣads',
      regionDeva: 'संपूर्ण भारतात; दहा मुख्य उपनिषदांपैकी एक',
      desc: 'A creation story in three short chapters. In the beginning there is the Self alone; he makes the worlds, then a person, from whom come speech, breath, eye, ear and mind, and he enters into them. Source of the mahāvākya prajñānaṃ brahma, “consciousness is Brahman”.',
      descDeva: 'याच्या तीन छोट्या अध्यायांत सृष्टीची कथा आहे. सुरुवातीला फक्त आत्मा होता. त्याने लोक निर्माण केले, मग माणूस घडवला आणि स्वतः त्याच्यात प्रवेश केला. ‘प्रज्ञानं ब्रह्म’, म्हणजे जाणीव हेच ब्रह्म, हे महावाक्य यातच आहे.'
    },
    {
      name: 'Kauṣītaki Upaniṣad',
      deva: 'कौषीतकी उपनिषद',
      category: 'Bāṣkala / Śāṅkhāyana (sits in Kauṣ Ā 3–6)',
      categoryDeva: 'बाष्कल / शांखायन (कौषीतकी आरण्यक ३–६)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '4 chapters',
      structureDeva: '४ अध्याय',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Four chapters, mostly in dialogue. They treat the soul’s journey after death, breath as that into which all the powers return, and the identity of breath with the conscious self. It is not among the ten principal Upaniṣads but is often listed just after them.',
      descDeva: 'याच्या चार अध्यायांत बहुतेक संवाद आहेत. मृत्यूनंतर आत्मा कुठे जातो, आणि प्राण व जाणीव एकच कसे, हे त्यात सांगितले आहे. मुख्य दहा उपनिषदांत ते नाही, पण त्यांच्यानंतर त्याचे नाव अनेकदा घेतात.'
    },
    {
      name: 'Other Rigvedic Upaniṣads',
      deva: 'इतर ऋग्वेदी उपनिषदे',
      category: 'Late / sectarian',
      categoryDeva: 'उशिराची / पंथांची',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '8 minor Upaniṣads in the Muktikā list',
      structureDeva: 'मुक्तिका यादीत ८ छोटी उपनिषदे',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The Muktikā list gives ten Rigvedic Upaniṣads. Beyond the Aitareya and the Kauṣītaki, the rest are mostly late and sectarian: Ātmabodha and Nirvāṇa, Mudgala (on the Puruṣa-sūkta), Nādabindu (sound-yoga), Akṣamālikā (the rosary), and Bahvṛca, Tripurā and Saubhāgya-lakṣmī (Śākta).',
      descDeva: 'मुक्तिका उपनिषदाच्या यादीत ऋग्वेदाची दहा उपनिषदे आहेत. ऐतरेय आणि कौषीतकी सोडली, तर बाकीची बहुतेक उशिराची आहेत. आत्मबोध, निर्वाण, पुरुषसूक्तावरचे मुद्गल, नादयोगाचे नादबिंदू, जपमाळेचे अक्षमालिका, आणि देवीची बह्वृच, त्रिपुरा व सौभाग्यलक्ष्मी अशी त्यांची नावे आहेत.'
    }
  ],
  yajur: [
    {
      name: 'Bṛhad-āraṇyaka Upaniṣad',
      deva: 'बृहदारण्यक उपनिषद्',
      category: 'Śukla Yajurveda — both recensions',
      categoryDeva: 'शुक्ल यजुर्वेद, दोन्ही शाखा',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '6 adhyāyas — the final book of the Śatapatha Brāhmaṇa',
      structureDeva: '६ अध्याय, शतपथ ब्राह्मणाचा शेवट',
      region: 'North & Central India (Mādhyandina); South & East (Kāṇva)',
      regionDeva: 'उत्तर व मध्य भारत (माध्यंदिन); दक्षिण व पूर्व (काण्व)',
      desc: 'The longest of the principal Upaniṣads and one of the oldest. Here are Yājñavalkya in the court of Janaka, the dialogue with Maitreyī on what survives death, the words “neti, neti” (not this, not this), and the mahāvākya ahaṃ brahmāsmi, “I am Brahman”.',
      descDeva: 'मुख्य उपनिषदांत हे सर्वांत मोठे आहे, आणि सर्वांत जुन्यांपैकीही एक आहे. जनकाच्या सभेतले याज्ञवल्क्य आणि मृत्यूनंतर काय उरते याविषयी मैत्रेयीशी त्यांचा संवाद यात आहे. ‘नेति, नेति’ आणि ‘अहं ब्रह्मास्मि’ (मी ब्रह्म आहे) ही वाक्ये यातलीच आहेत.'
    },
    {
      name: 'Īśa Upaniṣad (Īśāvāsya)',
      deva: 'ईशावास्य उपनिषद्',
      category: 'Śukla Yajurveda — VS ch. 40',
      categoryDeva: 'शुक्ल यजुर्वेद, वाजसनेयी संहिता अध्याय ४०',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '18 verses',
      structureDeva: '१८ मंत्र',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'One of the shortest of the principal Upaniṣads, and the only one that stands inside a Saṃhitā. Eighteen verses on the world as covered by the Lord, on acting without grasping, and on a self that is both far and near. Śaṅkara and other Vedāntins have commented on it.',
      descDeva: 'हे सर्वांत छोट्या मुख्य उपनिषदांपैकी एक आहे, आणि थेट संहितेत असलेले एकमेव आहे. सगळे जग ईश्वराने व्यापले आहे, म्हणून हाव न धरता कर्म करावे, असे त्याचे अठरा मंत्र सांगतात. शंकराचार्य आणि इतर अनेकांनी त्यावर भाष्ये लिहिली आहेत.'
    },
    {
      name: 'Taittirīya Upaniṣad',
      deva: 'तैत्तिरीय उपनिषद्',
      category: 'Kṛṣṇa Yajurveda — Taittirīya (TĀ 7–9)',
      categoryDeva: 'कृष्ण यजुर्वेद, तैत्तिरीय (आरण्यक ७–९)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '3 vallīs — Śikṣā, Brahmānanda, Bhṛgu',
      structureDeva: '३ वल्ली: शिक्षा, ब्रह्मानंद, भृगू',
      region: 'South India and beyond',
      regionDeva: 'दक्षिण भारत व इतरत्र',
      desc: 'Three short books. The Śikṣā-vallī gives the foundational precepts of Vedic education (satyaṃ vada, dharmaṃ cara). The Brahmānanda-vallī gives the pañca-kośa model — the five sheaths of the self from anna through ānanda. The Bhṛgu-vallī tells of Bhṛgu repeatedly returning to his father Varuṇa with the question "what is Brahman?"',
      descDeva: 'याच्या तीन भागांना वल्ली म्हणतात. पहिल्या वल्लीत ‘सत्यं वद, धर्मं चर’ (खरे बोल, धर्माने वाग) हा गुरूंचा उपदेश आहे. दुसरीत अन्नापासून आनंदापर्यंतचे माणसाचे पाच थर सांगितले आहेत. तिसरीत ‘ब्रह्म म्हणजे काय?’ असे विचारत भृगू पुन्हा पुन्हा वडिलांकडे जातो.'
    },
    {
      name: 'Kaṭha Upaniṣad',
      deva: 'कठ उपनिषद्',
      category: 'Kṛṣṇa Yajurveda — Kāṭhaka',
      categoryDeva: 'कृष्ण यजुर्वेद, काठक',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '2 adhyāyas · 6 vallīs · 119 verses',
      structureDeva: '२ अध्याय, ६ वल्ली, ११९ मंत्र',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The boy Naciketas is sent by his father to Yama, lord of death, and asks what remains when a person dies. Yama answers in verse: the body as a chariot (the senses its horses, the mind the reins, the intellect the charioteer), the path “sharp as a razor’s edge”, and the famous “uttiṣṭhata jāgrata”, arise, awake. Several of its verses reappear, nearly word for word, in the Bhagavad-gītā.',
      descDeva: 'वडिलांनी यमाकडे पाठवलेला नचिकेत त्याला विचारतो, ‘माणूस मेल्यावर काय उरते?’ यम सांगतो, शरीर हा रथ आहे, इंद्रिये घोडे आहेत, मन लगाम आहे आणि बुद्धी सारथी आहे. ‘उत्तिष्ठत जाग्रत’ (उठा, जागे व्हा) हे शब्द यातलेच आहेत. याचे काही श्लोक गीतेतही जवळजवळ तसेच येतात.'
    },
    {
      name: 'Śvetāśvatara Upaniṣad',
      deva: 'श्वेताश्वतर उपनिषद्',
      category: 'Kṛṣṇa Yajurveda, Śvetāśvatara school',
      categoryDeva: 'कृष्ण यजुर्वेद, श्वेताश्वतर शाखा',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '6 adhyāyas · 113 verses',
      structureDeva: '६ अध्याय, ११३ मंत्र',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Belongs to a Kṛṣṇa-Yajurveda school now mostly lost, though the Upaniṣad itself is fully preserved. One of the earliest texts to speak at length of a personal Lord, whom it calls Rudra, as the highest reality. It also uses ideas later known from Sāṅkhya and Yoga. Sometimes counted among the principal Upaniṣads, sometimes not.',
      descDeva: 'हे ज्या शाखेचे आहे ती शाखा आता लुप्त झाली आहे, पण उपनिषद पूर्ण उपलब्ध आहे. भक्ताला हाक मारता येईल असा ईश्वर हेच अंतिम सत्य आहे, असे सविस्तर सांगणाऱ्या सर्वांत जुन्या ग्रंथांपैकी ते एक आहे. त्या ईश्वराला ते रुद्र म्हणते.'
    },
    {
      name: 'Maitrāyaṇī (Maitrī) Upaniṣad',
      deva: 'मैत्रायणी (मैत्री) उपनिषद्',
      category: 'Kṛṣṇa Yajurveda — Maitrāyaṇī',
      categoryDeva: 'कृष्ण यजुर्वेद, मैत्रायणी',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '7 prapāṭhakas',
      structureDeva: '७ प्रपाठक',
      region: 'Western Maharashtra, Gujarat',
      regionDeva: 'पश्चिम महाराष्ट्र, गुजरात',
      desc: 'A late Upaniṣad, but rich in early yoga material. It lists six limbs of inner discipline (prāṇāyāma, pratyāhāra, dhyāna, dhāraṇā, tarka, samādhi) and teaches meditation on Aum and on the self in the heart. The eight limbs of Patañjali’s Yoga-sūtra share five of these.',
      descDeva: 'हे उशिराचे उपनिषद आहे, पण योगाचा जुना विचार समजण्यासाठी उपयोगी आहे. प्राणायाम, प्रत्याहार, ध्यान, धारणा, तर्क आणि समाधी अशी योगाची सहा अंगे ते सांगते. पतंजलींच्या आठ अंगांत यांतली पाच आहेत.'
    },
    {
      name: 'Other Yajurvedic Upaniṣads',
      deva: 'इतर यजुर्वेदी उपनिषदे',
      category: 'Late / sectarian',
      categoryDeva: 'उशिराची / पंथांची',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '19 (Śukla) + 32 (Kṛṣṇa) in the Muktikā list, principal ones included',
      structureDeva: 'मुक्तिका यादीत एकूण १९ (शुक्ल) + ३२ (कृष्ण)',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'The Mahānārāyaṇa (TĀ 10) and many late minor Upaniṣads: on yoga (Yogatattva, Yogakuṇḍalinī), renunciation (Jābāla, Subāla, Paramahaṃsa, Turīyātīta), Śiva (Kālāgnirudra, Pañcabrahma), Viṣṇu (Tārasāra) and Vedānta (Sarvasāra, Adhyātma). The Yajurveda has the largest share of the 108 in the Muktikā list.',
      descDeva: 'महानारायण उपनिषदाशिवाय इथे अनेक उशिराची छोटी उपनिषदे आहेत. योगावर योगतत्त्व आणि योगकुंडलिनी, संन्यासावर जाबाल आणि परमहंस, शिवावर कालाग्निरुद्र, वेदांतावर सर्वसार, अशी ती आहेत. मुक्तिका यादीतल्या १०८ पैकी सर्वाधिक उपनिषदे यजुर्वेदाचीच आहेत.'
    }
  ],
  sama: [
    {
      name: 'Chāndogya Upaniṣad',
      deva: 'छान्दोग्य उपनिषद्',
      category: 'Kauthuma (Chāndogya Brāhmaṇa 3–10)',
      categoryDeva: 'कौथुम (छान्दोग्य ब्राह्मण ३–१०)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '8 prapāṭhakas',
      structureDeva: '८ प्रपाठक',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Long and full of stories. Uddālaka teaches his son Śvetaketu (the mahāvākya tat tvam asi, “you are that”) with a banyan seed and with salt in water. It also has the meditation on Aum as udgītha, and Sanatkumāra’s teaching to Nārada that bhūman, the vast, is the highest. It is quoted very often in Vedānta.',
      descDeva: 'हे मोठे उपनिषद कथांनी भरलेले आहे. उद्दालक आपल्या मुलाला, श्वेतकेतूला, वडाचे बी आणि पाण्यातले मीठ दाखवून ‘तत्त्वमसि’ (ते तूच आहेस) हे समजावतात. ‘जे अमर्याद आहे त्यातच सुख आहे,’ ही सनत्कुमारांनी नारदांना दिलेली शिकवणही यातच आहे.'
    },
    {
      name: 'Kena Upaniṣad',
      deva: 'केनोपनिषद्',
      category: 'Jaiminīya / Talavakāra (JUB 4)',
      categoryDeva: 'जैमिनीय / तलवकार (जैमिनीय उपनिषद ब्राह्मण ४)',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '4 sections — opening in verse, closing in prose',
      structureDeva: '४ खंड, आधी पद्य आणि मग गद्य',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'A short dialogue on what lies behind the mind and senses. It opens with the question “by whom is the mind sent forth? by whose order does the first breath go forth?” and answers that the source cannot be known as an object is known. The prose half tells how a mysterious yakṣa humbled the gods, who had taken Brahman’s victory for their own; the goddess Umā explains it to Indra.',
      descDeva: '‘मन कोणाच्या प्रेरणेने धावते? पहिला श्वास कोणाच्या आज्ञेने चालतो?’ या प्रश्नांनी हे छोटे उपनिषद सुरू होते. गद्य भागात एक कथा आहे. ब्रह्माने मिळवलेला विजय देवांना स्वतःचा वाटतो, तेव्हा एक यक्ष येऊन त्यांचा गर्व उतरवतो. शेवटी उमा इंद्राला खरे काय ते सांगते.'
    },
    {
      name: 'Other Sāmavedic Upaniṣads',
      deva: 'इतर सामवेदी उपनिषदे',
      category: 'Late / sectarian',
      categoryDeva: 'उशिराची / पंथांची',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '14 minor Upaniṣads in the Muktikā list',
      structureDeva: 'मुक्तिका यादीत १४ छोटी उपनिषदे',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Mostly short and late: Jābāla-darśana, Maitreya, Vajrasūcikā (which denies that birth makes a brahmin), Rudrākṣa-jābāla, Yoga-cūḍāmaṇi, Saṃnyāsa, Mahā, Vāsudeva and others. Several belong to particular traditions, such as the Śaiva or Vaiṣṇava. Their dates are uncertain.',
      descDeva: 'ही बहुतेक छोटी आणि उशिराची आहेत. जाबालदर्शन, मैत्रेय, रुद्राक्षजाबाल, योगचूडामणी, संन्यास, वासुदेव अशी त्यांची नावे आहेत. जन्मामुळे कोणी ब्राह्मण ठरत नाही, असे वज्रसूचिका उपनिषद सांगते. त्यांचे काळ निश्चित सांगता येत नाहीत.'
    }
  ],
  atharva: [
    {
      name: 'Muṇḍaka Upaniṣad',
      deva: 'मुण्डक उपनिषद्',
      category: 'Atharvaveda — Śaunakīya',
      categoryDeva: 'अथर्ववेद, शौनकीय',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '3 muṇḍakas × 2 khaṇḍas · 64 verses',
      structureDeva: '३ मुंडक, प्रत्येकात २ खंड, ६४ मंत्र',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Opens with the distinction of higher and lower knowledge (parā vidyā and aparā vidyā). Source of the famous two-bird verse — one eats the fruit, the other only watches — and of the modern Indian republic’s motto satyam eva jayate, "truth alone triumphs". Verse throughout; among the most-recited mukhya Upaniṣads.',
      descDeva: 'परा आणि अपरा, म्हणजे श्रेष्ठ आणि सामान्य विद्येतल्या फरकापासून हे सुरू होते. एकाच झाडावरच्या दोन पक्ष्यांचे प्रसिद्ध चित्र यात आहे. त्यांतला एक फळ खातो आणि दुसरा फक्त पाहतो. ‘सत्यमेव जयते’ हे भारताचे बोधवाक्यही यातूनच घेतले आहे.'
    },
    {
      name: 'Māṇḍūkya Upaniṣad',
      deva: 'माण्डूक्य उपनिषद्',
      category: 'Atharvaveda — Śaunakīya',
      categoryDeva: 'अथर्ववेद, शौनकीय',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '12 passages (the shortest mukhya)',
      structureDeva: '१२ मंत्र (सर्वांत छोटे मुख्य उपनिषद)',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Twelve short passages on four states of consciousness: waking, dream, deep sleep, and turīya, the “fourth” beyond all three. The three sounds of Aum (a, u, m) stand for the first three, and the soundless Aum for the fourth. Gauḍapāda’s Kārikā on it, with the commentary under Śaṅkara’s name, is a foundation of Advaita Vedānta.',
      descDeva: 'जागेपण, स्वप्न, गाढ झोप आणि त्यांच्या पलीकडची चौथी अवस्था, तुरीय, यांविषयी याचे बारा मंत्र आहेत. ॐ मधले अ, उ, म हे ध्वनी पहिल्या तीन अवस्थांसाठी आहेत, आणि ध्वनीपलीकडचा ॐ चौथीसाठी आहे. गौडपादांची यावरची कारिका अद्वैत वेदांताचा पाया मानतात.'
    },
    {
      name: 'Praśna Upaniṣad',
      deva: 'प्रश्न उपनिषद्',
      category: 'Atharvaveda — Paippalāda',
      categoryDeva: 'अथर्ववेद, पैप्पलाद',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '6 questions, prose',
      structureDeva: '६ प्रश्न, बहुतेक गद्यात',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Six students bring six questions to the sage Pippalāda: where do creatures come from? which powers hold up the body, and which is greatest? where does breath come from? what happens in sleep and dream? what does meditation on Aum bring? and who is the person of sixteen parts? He answers each in turn.',
      descDeva: 'सहा जिज्ञासू पिप्पलाद ऋषींकडे सहा प्रश्न घेऊन येतात. प्राणी कुठून येतात? शरीर कोण सांभाळते? प्राण कुठून येतो? झोपेत काय होते? ॐ च्या ध्यानाने काय मिळते? सोळा कलांचा पुरुष कोण? पिप्पलाद एकेक करून उत्तरे देतात.'
    },
    {
      name: 'Sectarian Atharva Upaniṣads',
      deva: 'पंथांची अथर्ववेदी उपनिषदे',
      category: 'Late / sectarian',
      categoryDeva: 'उशिराची / पंथांची',
      status: 'Fully Extant',
      statusDeva: 'पूर्णपणे उपलब्ध',
      structure: '~28 minor Upaniṣads in the Muktikā list',
      structureDeva: 'मुक्तिका यादीत सुमारे २८ छोटी उपनिषदे',
      region: 'Pan-Indian',
      regionDeva: 'संपूर्ण भारतात',
      desc: 'Many of the minor Upaniṣads of particular traditions are placed under the Atharvaveda. Vaiṣṇava (Nṛsiṃha-tāpinī, Rāma-tāpinī, Gopāla-tāpinī), Śaiva (Atharvaśiras, Śarabha, Bṛhajjābāla), Śākta (Sītā, Tripurā-tāpinī), and others (Śāṇḍilya, Pāśupata-brahma, Tripādvibhūti). They show how later traditions linked themselves to the Veda.',
      descDeva: 'वेगवेगळ्या पंथांची अनेक छोटी उपनिषदे अथर्ववेदाशी जोडलेली आहेत. वैष्णवांची नृसिंहतापिनी, रामतापिनी आणि गोपालतापिनी, शैवांची अथर्वशिर आणि बृहज्जाबाल, आणि देवीभक्तांची सीता व त्रिपुरातापिनी अशी ती आहेत. नंतरच्या पंथांनी आपले नाते वेदांशी कसे जोडले, हे त्यांवरून दिसते.'
    }
  ]
};

const UPANISHAD_PASSAGES_DATA: Record<string, KeySukta[]> = {
  rig: [
    {
      name: 'Prajñānaṃ brahma — the Rigvedic mahāvākya',
      nameDeva: 'प्रज्ञानं ब्रह्म: ऋग्वेदाचे महावाक्य',
      citation: 'Aitareya Up. 3.1.3',
      citationDeva: 'ऐतरेय उपनिषद ३.१.३',
      summary: 'The Aitareya’s closing teaching in two words: prajñānaṃ brahma, “consciousness is Brahman”. Vedānta tradition counts it among the four mahāvākyas (great sayings), one from each Veda.',
      summaryDeva: 'ऐतरेय उपनिषदाची शिकवण या दोन शब्दांत आली आहे. जाणीव हेच ब्रह्म आहे, असा त्यांचा अर्थ आहे. वेदांत परंपरा प्रत्येक वेदातले एक महावाक्य मानते, आणि ऋग्वेदाचे महावाक्य हे आहे.',
      verse: {
        deva: 'प्रज्ञानं ब्रह्म ॥',
        trans: 'prajñānaṃ brahma ||',
        cite: 'Aitareya Up. 3.1.3'
      }
    },
    {
      name: 'The Self alone in the beginning',
      nameDeva: 'सुरुवातीला फक्त आत्मा',
      citation: 'Aitareya Up. 1.1.1',
      citationDeva: 'ऐतरेय उपनिषद १.१.१',
      summary: 'The opening of the Aitareya. In the beginning there was the Self alone. He thought, “Let me create worlds,” and made them. Then he drew a person out of the waters, and from that person’s mouth, nose, eyes and ears came speech, breath, sight and hearing.',
      summaryDeva: 'सुरुवातीला फक्त आत्मा होता. ‘मी लोक निर्माण करावेत,’ असा विचार त्याने केला आणि ते निर्माण केले. मग त्याने पाण्यातून एक पुरुष घडवला. त्याच्या तोंडातून वाणी, नाकातून श्वास, डोळ्यांतून दृष्टी आणि कानांतून ऐकणे आले.'
    },
    {
      name: 'Prāṇa as the conscious self',
      nameDeva: 'प्राण म्हणजेच जाणीव',
      citation: 'Kauṣītaki Up. 3',
      citationDeva: 'कौषीतकी उपनिषद ३',
      summary: 'Indra tells King Pratardana, “I am prāṇa, the conscious self.” Breath and consciousness, he says, live together in the body and leave it together. Where the Aitareya calls consciousness Brahman, the Kauṣītaki joins it with breath.',
      summaryDeva: '‘मी प्राण आहे, मीच जाणणारा आत्मा आहे,’ असे इंद्र प्रतर्दन राजाला सांगतो. प्राण आणि जाणीव शरीरात एकत्र राहतात आणि एकत्रच निघून जातात. म्हणून जो प्राण, तीच जाणीव, असे तो म्हणतो.'
    },
    {
      name: 'The path of the dead',
      nameDeva: 'मृत्यूनंतरची वाट',
      citation: 'Kauṣītaki Up. 1',
      citationDeva: 'कौषीतकी उपनिषद १',
      summary: 'The Kauṣītaki opens with the soul’s journey after death. All who leave this world go first to the moon, which questions them. Those who cannot answer return as rain and are born again according to their deeds. Those who can answer go on by the devayāna, the path of the gods, to the world of Brahman.',
      summaryDeva: 'मेल्यावर सगळे आधी चंद्राकडे जातात, आणि चंद्र त्यांना प्रश्न विचारतो, असे हे उपनिषद सांगते. ज्यांना उत्तर देता येत नाही ते पावसाबरोबर परत येतात आणि कर्माप्रमाणे पुन्हा जन्म घेतात. ज्यांना देता येते ते देवयान या वाटेने ब्रह्मलोकाला जातात.'
    }
  ],
  yajur: [
    {
      name: 'Ahaṃ brahmāsmi — the Yajurvedic mahāvākya',
      nameDeva: 'अहं ब्रह्मास्मि: यजुर्वेदाचे महावाक्य',
      citation: 'Bṛhad. Up. 1.4.10',
      citationDeva: 'बृहदारण्यक उपनिषद १.४.१०',
      summary: 'In the beginning there was Brahman alone. It knew itself, “I am Brahman,” and so it became everything. The Upaniṣad adds that whoever knows this today becomes all this too. Vedānta tradition counts it as the Yajurveda’s mahāvākya.',
      summaryDeva: 'सुरुवातीला फक्त ब्रह्म होते. ‘मी ब्रह्म आहे,’ असे त्याने स्वतःला ओळखले, आणि म्हणून ते सगळे काही झाले. आजही जो हे जाणतो तो सगळे काही होतो, असे उपनिषद पुढे सांगते. हे यजुर्वेदाचे महावाक्य मानतात.',
      verse: {
        deva: 'अहं ब्रह्मास्मि ॥',
        trans: 'ahaṃ brahmāsmi ||',
        cite: 'Bṛhad. Up. 1.4.10'
      }
    },
    {
      name: 'Neti, neti — "not this, not this"',
      nameDeva: 'नेति, नेति',
      citation: 'Bṛhad. Up. 2.3.6 · 4.5.15',
      citationDeva: 'बृहदारण्यक उपनिषद २.३.६, ४.५.१५',
      summary: '“Not this, not this.” Whatever description you give of the self, it is not that. The Upaniṣad says so because the self cannot be grasped as a thing is grasped. Advaita teachers later made much use of this way of pointing by denial.',
      summaryDeva: '‘नेति, नेति’ म्हणजे ‘असे नाही, असे नाही’. आत्म्याचे कोणतेही वर्णन केले तरी तो तेवढाच नसतो, कारण वस्तूसारखा तो हातात धरता येत नाही. जे तो नाही ते बाजूला काढत जाण्याची ही रीत अद्वैताच्या आचार्यांनी पुढे खूप वापरली.'
    },
    {
      name: 'Yājñavalkya and Maitreyī',
      nameDeva: 'याज्ञवल्क्य आणि मैत्रेयी',
      citation: 'Bṛhad. Up. 2.4 · 4.5',
      citationDeva: 'बृहदारण्यक उपनिषद २.४, ४.५',
      summary: 'Before leaving the householder’s life, Yājñavalkya offers to divide his wealth between his two wives. Maitreyī asks, “What would I do with that by which I cannot become immortal?” He answers that it is for the love of the self that everything is dear. It is one of the best-known dialogues of the Upaniṣads.',
      summaryDeva: 'घर सोडण्याआधी याज्ञवल्क्य आपली संपत्ती दोन पत्नींत वाटायला निघतात. मैत्रेयी विचारते, ‘जिने मी अमर होणार नाही, ती संपत्ती घेऊन मी काय करू?’ तेव्हा ते सांगतात, ‘आपल्याला जे जे प्रिय असते, ते आत्म्यासाठीच प्रिय असते.’'
    },
    {
      name: 'Naciketas and Yama',
      nameDeva: 'नचिकेत आणि यम',
      citation: 'Kaṭha Up. 1',
      citationDeva: 'कठ उपनिषद १',
      summary: 'The boy Naciketas, sent by his father to Death, is offered long life, sons, land, wealth and heavenly maidens in place of his one question: when a person dies, does something remain or not? He refuses them all. Yama is pleased, and answers.',
      summaryDeva: 'माणूस मेल्यावर काही उरते की नाही, असा नचिकेताचा प्रश्न आहे. तो सोडून दे, असे म्हणत यम त्याला दीर्घायुष्य, मुले, जमीन, संपत्ती आणि अप्सरा देऊ करतो. नचिकेत काहीच घेत नाही आणि प्रश्नावर ठाम राहतो. यम प्रसन्न होतो आणि उत्तर देतो.'
    },
    {
      name: 'The razor\'s edge',
      nameDeva: 'वस्तऱ्याची धार',
      citation: 'Kaṭha Up. 1.3.14',
      citationDeva: 'कठ उपनिषद १.३.१४',
      summary: 'A famous verse. “Arise, awake, go to the best teachers and learn. The wise say that the path is hard, like the sharp edge of a razor.” Vivekananda often used its opening in his call “Arise, awake, and stop not till the goal is reached”. Somerset Maugham took the title of his novel The Razor’s Edge from the second line.',
      summaryDeva: '‘उठा, जागे व्हा, चांगल्या गुरूंकडे जाऊन शिका. ही वाट वस्तऱ्याच्या धारेसारखी कठीण आहे, असे ज्ञानी सांगतात,’ असा या मंत्राचा अर्थ आहे. ‘उठा, जागे व्हा’ हे आवाहन विवेकानंदांनी घरोघरी पोहोचवले. सॉमरसेट मॉम यांच्या ‘द रेझर्स एज’ या कादंबरीचे नावही यावरूनच आले.',
      verse: {
        deva: 'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत ।\nक्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति ॥',
        trans: 'uttiṣṭhata jāgrata prāpya varān nibodhata |\nkṣurasya dhārā niśitā duratyayā durgaṃ pathas tat kavayo vadanti ||',
        cite: 'Kaṭha Up. 1.3.14'
      }
    },
    {
      name: 'The pañca-kośa — the five sheaths',
      nameDeva: 'पंचकोश: माणसाचे पाच थर',
      citation: 'Taittirīya Up. 2',
      citationDeva: 'तैत्तिरीय उपनिषद २',
      summary: 'The Brahmānanda-vallī describes a person as five selves, one inside another: of food (annamaya), of breath (prāṇamaya), of mind (manomaya), of understanding (vijñānamaya) and of bliss (ānandamaya). Later Vedānta called them the five sheaths, pañca-kośa.',
      summaryDeva: 'माणूस म्हणजे एकात एक बसलेले पाच थर आहेत, असे इथे सांगितले आहे. बाहेरून आत ते अन्न, प्राण, मन, बुद्धी आणि आनंद असे येतात. पुढे वेदांतात त्यांनाच पंचकोश म्हणू लागले.'
    }
  ],
  sama: [
    {
      name: 'Tat tvam asi — the Sāmavedic mahāvākya',
      nameDeva: 'तत्त्वमसि: सामवेदाचे महावाक्य',
      citation: 'Chāndogya Up. 6.8.7',
      citationDeva: 'छान्दोग्य उपनिषद ६.८.७',
      summary: 'Uddālaka teaches his son Śvetaketu about the one reality behind everything, and nine times he ends with the same words: tat tvam asi, Śvetaketo, “you are that”. Vedānta tradition counts it as the Sāmaveda’s mahāvākya. Śaṅkara, Rāmānuja and Madhva each explain it differently.',
      summaryDeva: 'सगळ्याच्या मुळाशी एकच सत्य आहे, हे उद्दालक आपल्या मुलाला, श्वेतकेतूला समजावतात. नऊ वेळा ते त्याच शब्दांनी शेवट करतात, ‘ते तूच आहेस.’ हे सामवेदाचे महावाक्य मानतात. शंकराचार्य, रामानुजाचार्य आणि मध्वाचार्य त्याचा अर्थ वेगवेगळा लावतात.',
      verse: {
        deva: 'स य एषोऽणिमैतदात्म्यमिदं सर्वम् । तत्सत्यम् । स आत्मा । तत्त्वमसि श्वेतकेतो ॥',
        trans: 'sa ya eṣo\'ṇimaitad-ātmyam idaṃ sarvam | tat satyam | sa ātmā | tat tvam asi śvetaketo ||',
        cite: 'Chāndogya Up. 6.8.7'
      }
    },
    {
      name: 'The salt in water',
      nameDeva: 'पाण्यातले मीठ',
      citation: 'Chāndogya Up. 6.13',
      citationDeva: 'छान्दोग्य उपनिषद ६.१३',
      summary: 'Uddālaka asks Śvetaketu to put a lump of salt in water and come back in the morning. The salt can no longer be seen or taken out, but every sip tastes of it. “In the same way you do not see what is real here, though it is here. That is what you are.”',
      summaryDeva: 'उद्दालक श्वेतकेतूला मिठाचा खडा पाण्यात टाकायला सांगतात आणि सकाळी बोलावतात. मीठ दिसत नाही आणि बाहेरही काढता येत नाही, पण पाण्याचा प्रत्येक घोट खारट लागतो. ‘सत्यही असेच सगळीकडे आहे, पण दिसत नाही. ते तूच आहेस,’ असे वडील म्हणतात.'
    },
    {
      name: 'By whom is the mind sent?',
      nameDeva: 'मन कोणाच्या प्रेरणेने धावते?',
      citation: 'Kena Up. 1.1',
      citationDeva: 'केन उपनिषद १.१',
      summary: 'The opening of the Kena puts its whole question in one verse. By whom is the mind sent forth, who sets the first breath in motion, by whom is speech prompted, and which god yokes the eye and the ear? The next verse speaks of “the ear of the ear, the mind of the mind”.',
      summaryDeva: 'मन कोणाच्या प्रेरणेने धावते? पहिला श्वास कोण चालवतो? आपण कोणाच्या प्रेरणेने बोलतो? डोळे आणि कान कोण कामाला लावतो? केन उपनिषद या प्रश्नांनी सुरू होते. ‘तो कानाचा कान आहे, मनाचे मन आहे,’ असे पुढचा मंत्र सांगतो.',
      verse: {
        deva: 'केनेषितं पतति प्रेषितं मनः केन प्राणः प्रथमः प्रैति युक्तः ।\nकेनेषितां वाचमिमां वदन्ति चक्षुः श्रोत्रं क उ देवो युनक्ति ॥',
        trans: 'keneṣitaṃ patati preṣitaṃ manaḥ kena prāṇaḥ prathamaḥ praiti yuktaḥ |\nkeneṣitāṃ vācam imāṃ vadanti cakṣuḥ śrotraṃ ka u devo yunakti ||',
        cite: 'Kena Up. 1.1'
      }
    },
    {
      name: 'Bhūman — the great is bliss',
      nameDeva: 'भूमा: जे अमर्याद, तेच सुख',
      citation: 'Chāndogya Up. 7.23–24',
      citationDeva: 'छान्दोग्य उपनिषद ७.२३–२४',
      summary: 'Nārada has studied the Vedas and many sciences, and is still in sorrow. Sanatkumāra leads him step by step to something always greater, until he reaches the last: “Where one sees nothing else, hears nothing else, knows nothing else, that is the bhūman, the vast. There is no happiness in the small; the vast alone is happiness.”',
      summaryDeva: 'नारदांनी वेद आणि अनेक शास्त्रे शिकली होती, तरी त्यांच्या मनातले दुःख गेले नव्हते. सनत्कुमार त्यांना एकेक पायरी वर नेतात आणि शेवटी सांगतात, ‘थोड्यात सुख नसते. जे अमर्याद आहे तेच सुख आहे.’ या अमर्यादालाच ते भूमा म्हणतात.'
    }
  ],
  atharva: [
    {
      name: 'Satyam eva jayate — truth alone triumphs',
      nameDeva: 'सत्यमेव जयते',
      citation: 'Muṇḍaka Up. 3.1.6',
      citationDeva: 'मुंडक उपनिषद ३.१.६',
      summary: 'The national motto of India. “Truth alone triumphs, not untruth. By truth is laid out the path of the gods, on which the sages, their desires fulfilled, go to where the highest treasure of truth is.” The words satyam eva jayate stand below the national emblem.',
      summaryDeva: '‘सत्याचाच विजय होतो, असत्याचा नाही. देवांकडे जाणारी वाट सत्यानेच तयार झाली आहे,’ असे हा मंत्र सांगतो. ज्यांच्या इच्छा पूर्ण झाल्या आहेत असे ऋषी त्या वाटेने सत्याच्या परम ठेव्याकडे जातात. यातले पहिले शब्द भारताचे बोधवाक्य आहेत.',
      verse: {
        deva: 'सत्यमेव जयते नानृतं सत्येन पन्था विततो देवयानः ।\nयेनाक्रमन्त्यृषयो ह्याप्तकामा यत्र तत्सत्यस्य परमं निधानम् ॥',
        trans: 'satyam eva jayate nānṛtaṃ satyena panthā vitato devayānaḥ |\nyenākramanty ṛṣayo hy āptakāmā yatra tat satyasya paramaṃ nidhānam ||',
        cite: 'Muṇḍaka Up. 3.1.6'
      }
    },
    {
      name: 'The two birds on the same tree',
      nameDeva: 'एकाच झाडावरचे दोन पक्षी',
      citation: 'Muṇḍaka Up. 3.1.1',
      citationDeva: 'मुंडक उपनिषद ३.१.१',
      summary: 'Two birds, close friends, sit in the same tree. One eats the sweet fruit; the other only looks on. The verse comes from the Ṛgveda (1.164.20) and appears again in the Śvetāśvatara. Vedānta usually reads the birds as the individual self and the Lord or witness.',
      summaryDeva: 'दोन पक्षी एकाच झाडावर बसले आहेत आणि ते मित्र आहेत. एक गोड फळ खातो, दुसरा फक्त पाहतो. हा मंत्र मुळात ऋग्वेदातला (१.१६४.२०) आहे. फळ खाणारा म्हणजे जीव आणि पाहणारा म्हणजे ईश्वर किंवा साक्षी, असा अर्थ वेदांतात लावतात.',
      verse: {
        deva: 'द्वा सुपर्णा सयुजा सखाया समानं वृक्षं परिषस्वजाते ।\nतयोरन्यः पिप्पलं स्वाद्वत्त्यनश्नन्नन्यो अभिचाकशीति ॥',
        trans: 'dvā suparṇā sayujā sakhāyā samānaṃ vṛkṣaṃ pariṣasvajāte |\ntayor anyaḥ pippalaṃ svādv atty anaśnann anyo abhicākaśīti ||',
        cite: 'Muṇḍaka Up. 3.1.1'
      }
    },
    {
      name: 'Aum and the four states',
      nameDeva: 'ॐ आणि चार अवस्था',
      citation: 'Māṇḍūkya Up. 1',
      citationDeva: 'मांडूक्य उपनिषद १',
      summary: 'The opening of the Māṇḍūkya. “This syllable is all this. What was, what is and what will be, all is only Aum. And whatever else is beyond the three times, that too is only Aum.” Gauḍapāda’s Kārikā, an early work of Advaita Vedānta, starts from this Upaniṣad.',
      summaryDeva: '‘ॐ हे अक्षर म्हणजेच हे सगळे आहे. जे होते, जे आहे आणि जे होणार आहे, ते सगळे ॐ आहे. या तिन्ही काळांपलीकडे जे आहे, तेही ॐ आहे,’ असे मांडूक्य उपनिषदाचा पहिला मंत्र सांगतो. गौडपादांची कारिका याच उपनिषदावर आहे.',
      verse: {
        deva: 'ओमित्येतदक्षरमिदꣳ सर्वं तस्योपव्याख्यानं भूतं भवद्भविष्यदिति सर्वमोङ्कार एव ।\nयच्चान्यत्त्रिकालातीतं तदप्योङ्कार एव ॥',
        trans: 'om ity etad akṣaram idaṃ sarvaṃ tasyopavyākhyānaṃ bhūtaṃ bhavad bhaviṣyad iti sarvam oṅkāra eva |\nyac cānyat trikālātītaṃ tad apy oṅkāra eva ||',
        cite: 'Māṇḍūkya Up. 1'
      }
    },
    {
      name: 'The six questions to Pippalāda',
      nameDeva: 'पिप्पलादांना विचारलेले सहा प्रश्न',
      citation: 'Praśna Up. 1–6',
      citationDeva: 'प्रश्न उपनिषद १–६',
      summary: 'Six students, Kabandhī, Bhārgava, Kauśalya, Sauryāyaṇī, Satyakāma and Sukeśā, go to Pippalāda and ask in turn: where do creatures come from? which powers hold up the body? where does breath come from? what happens in sleep and dream? what is gained by meditating on Aum? and who is the person of sixteen parts? Before answering, he asks them to live with him for a year.',
      summaryDeva: 'कबंधी, भार्गव, कौसल्य, सौर्यायणी, सत्यकाम आणि सुकेशा हे सहा जण पिप्पलाद ऋषींकडे येतात. ‘आधी एक वर्ष इथे राहा, मग विचारा,’ असे ऋषी सांगतात. मग ते क्रमाने प्राणी, शरीर, प्राण, झोप, ॐ आणि सोळा कलांचा पुरुष यांविषयी विचारतात.'
    }
  ]
};

function ShakhaCard({ shakha, lang }: { shakha: Shakha; lang: string }) {
  const [expanded, setExpanded] = useState(false);
  const statusLabel = lang === 'mr' ? 'स्थिती' : 'Status';
  const structureLabel = lang === 'mr' ? 'रचना' : 'Structure';
  const regionLabel = lang === 'mr' ? 'मुख्य प्रदेश' : 'Primary Region';
  
  const statusVal = lang === 'mr' ? shakha.statusDeva : shakha.status;
  const structureVal = lang === 'mr' ? shakha.structureDeva : shakha.structure;
  const regionVal = lang === 'mr' ? shakha.regionDeva : shakha.region;
  const descVal = lang === 'mr' ? shakha.descDeva : shakha.desc;

  const getStatusClass = (status: string) => {
    if (status.includes('Fully Extant')) return 'extant';
    if (status.includes('Partially Extant')) return 'partial';
    return 'lost';
  };

  return (
    <div className="shakha-card" onClick={() => setExpanded(!expanded)}>
      <div className="shakha-card-header">
        <div className="shakha-title-group">
          <h4>{lang === 'mr' ? shakha.deva : shakha.name}</h4>
          {lang !== 'mr' && <div className="shakha-deva">{shakha.deva}</div>}
        </div>
        <span className={`shakha-badge ${getStatusClass(shakha.status)}`}>
          {statusVal}
        </span>
      </div>
      {(shakha.category || shakha.categoryDeva) && (
        <div className="shakha-category">
          {lang === 'mr' ? shakha.categoryDeva : shakha.category}
        </div>
      )}
      <p className="shakha-snippet">
        {descVal.length > 90 ? `${descVal.substring(0, 90)}...` : descVal}
      </p>
      <div className="shakha-card-footer">
        <span style={{ color: 'var(--ink-soft)' }}>{structureVal.split(',')[0]}</span>
        <span className="shakha-expand-hint">
          {expanded ? (lang === 'mr' ? 'कमी करा ▲' : 'Show less ▲') : (lang === 'mr' ? 'तपशील ▼' : 'Details ▼')}
        </span>
      </div>
      {expanded && (
        <div className="shakha-expanded-details" onClick={(e) => e.stopPropagation()}>
          <div className="shakha-meta-item">
            <strong>{statusLabel}:</strong> {statusVal}
          </div>
          <div className="shakha-meta-item">
            <strong>{structureLabel}:</strong> {structureVal}
          </div>
          <div className="shakha-meta-item">
            <strong>{regionLabel}:</strong> {regionVal}
          </div>
          <p className="shakha-detail-desc">{descVal}</p>
        </div>
      )}
    </div>
  );
}

function KeySuktaCard({ sukta, lang }: { sukta: KeySukta; lang: string }) {
  const [showVerse, setShowVerse] = useState(false);
  const title = lang === 'mr' ? sukta.nameDeva : sukta.name;
  const citation = lang === 'mr' ? sukta.citationDeva : sukta.citation;
  const summary = lang === 'mr' ? sukta.summaryDeva : sukta.summary;
  const detail = lang === 'mr' ? sukta.detailDeva : sukta.detail;

  return (
    <div className="sukta-item">
      <div className="sukta-header">
        <div className="sukta-title-group">
          <h4>{title}</h4>
          {lang !== 'mr' && <div className="shakha-deva" style={{ marginTop: 2 }}>{sukta.nameDeva}</div>}
        </div>
        <span className="sukta-cite">{citation}</span>
      </div>
      <p className="sukta-desc">{summary}</p>
      {detail && <p className="sukta-detail">{detail}</p>}
      {sukta.page && <p className="verse-to-cards"><Link href={`/vedas/suktas/${sukta.page}/`}>{lang === 'mr' ? 'संपूर्ण सूक्त अर्थासह वाचा →' : 'Read the whole hymn with its meaning →'}</Link></p>}
      {sukta.verse && (
        <>
          <button 
            type="button" 
            className="verse-toggle-btn"
            onClick={() => setShowVerse(!showVerse)}
          >
            <span>{showVerse ? '✕' : 'ॐ'}</span>
            <span>
              {showVerse 
                ? (lang === 'mr' ? 'मंत्र लपवा' : 'Hide Verse') 
                : (lang === 'mr' ? 'मंत्र पाहा' : 'Show Featured Verse')}
            </span>
          </button>
          {showVerse && (
            <div className="verse-panel">
              <div className="deva-line">
                {sukta.verse.deva.split('\n').map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
              {lang === 'en' && (
                <div className="translit-line">
                  {transliterate(sukta.verse.deva).split('\n').map((l, i) => (
                    <div key={i}>{l}</div>
                  ))}
                </div>
              )}
              <p className="trans">{sukta.verse.trans}</p>
              <div className="cite">{sukta.verse.cite}</div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function SamhitaSubPanel({ vedaId, lang }: { vedaId: string; lang: string }) {
  const [subTab, setSubTab] = useState<'shakhas' | 'suktas'>('shakhas');
  
  const shakhas = SHAKHAS_DATA[vedaId] || [];
  const suktas = SUKTAS_DATA[vedaId] || [];

  const intros: Record<string, { en: string; mr: string }> = {
    rig: {
      en: 'According to Patañjali the Rigveda had 21 shakhas (branches). Today the Śākala branch is the one taught and recited almost everywhere; the others are known through rare manuscripts, auxiliary texts or references.',
      mr: 'ऋग्वेदाच्या २१ शाखा होत्या, असे पतंजलींच्या महाभाष्यात म्हटले आहे. आज जवळजवळ सर्वत्र शाकल शाखाच शिकतात. इतर शाखांची काही दुर्मिळ हस्तलिखिते, विधिग्रंथ किंवा फक्त उल्लेख उरले आहेत.'
    },
    yajur: {
      en: 'The Yajurveda has two major currents, Śukla (White) and Kṛṣṇa (Black), and tradition speaks of 100 or 101 branches. The Saṃhitās of six schools survive. The Mādhyandina, Kāṇva and Taittirīya are widely recited; the others are rare or known only from manuscripts.',
      mr: 'यजुर्वेदाचे शुक्ल आणि कृष्ण असे दोन प्रवाह आहेत. त्याच्या शंभरावर शाखा होत्या, असे परंपरा सांगते. आज सहा शाखांच्या संहिता उपलब्ध आहेत. त्यांपैकी माध्यंदिन, काण्व आणि तैत्तिरीय शाखांचे पठण मोठ्या प्रमाणावर होते.'
    },
    sama: {
      en: 'Tradition gives the Sāmaveda 1,000 shakhas (“sahasravartmā”, of a thousand paths). Three survive today. They differ in their ways of singing and of writing down the chant.',
      mr: 'सामवेदाला ‘सहस्रवर्त्मा’, म्हणजे हजार वाटांचा, असे म्हणत. आज त्याच्या तीनच शाखा उपलब्ध आहेत. गाण्याची आणि स्वर लिहिण्याची पद्धत प्रत्येक शाखेत थोडी वेगळी आहे.'
    },
    atharva: {
      en: 'According to the Caraṇavyūha the Atharvaveda had 9 shakhas. Two survive today, the Śaunakīya and the Paippalāda. Manuscripts of the Paippalāda came to scholars’ notice in Odisha in the 20th century, where the tradition had been kept up.',
      mr: 'अथर्ववेदाच्या ९ शाखा होत्या, असे चरणव्यूह हा ग्रंथ सांगतो. आज शौनकीय आणि पैप्पलाद या दोनच उपलब्ध आहेत. पैप्पलाद शाखा ओडिशात जपली गेली, आणि विसाव्या शतकात तिची हस्तलिखिते अभ्यासकांसमोर आली.'
    }
  };

  const intro = intros[vedaId]?.[lang as 'en' | 'mr'] || '';

  return (
    <div className="samhita-sub-panel">
      <p className="samhita-intro">{intro}</p>
      
      <nav className="samhita-tabs-nav" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'shakhas'}
          className={`samhita-tab-btn ${subTab === 'shakhas' ? 'is-active' : ''}`}
          onClick={() => setSubTab('shakhas')}
        >
          {lang === 'mr' ? 'संहितेच्या शाखा' : 'Recensions (Shakhas)'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'suktas'}
          className={`samhita-tab-btn ${subTab === 'suktas' ? 'is-active' : ''}`}
          onClick={() => setSubTab('suktas')}
        >
          {lang === 'mr' ? 'प्रसिद्ध सूक्ते आणि ऋचा' : 'Key Hymns & Verses'}
        </button>
      </nav>

      {subTab === 'shakhas' ? (
        <div className="shakha-grid">
          {shakhas.map((shakha, i) => (
            <ShakhaCard key={i} shakha={shakha} lang={lang} />
          ))}
        </div>
      ) : (
        <div className="sukta-list">
          {suktas.map((sukta, i) => (
            <KeySuktaCard key={i} sukta={sukta} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}

function BrahmanaSubPanel({ vedaId, lang }: { vedaId: string; lang: string }) {
  const [subTab, setSubTab] = useState<'brahmanas' | 'passages'>('brahmanas');

  const brahmanas = BRAHMANAS_DATA[vedaId] || [];
  const passages = PASSAGES_DATA[vedaId] || [];

  const intros: Record<string, { en: string; mr: string }> = {
    rig: {
      en: 'Of the Rigveda’s Brāhmaṇa literature, two complete texts survive: the Aitareya, on the great Soma sacrifices and the Rājasūya consecration, and the Kauṣītaki, on domestic and seasonal rites. A third — the Paiṅgi — is lost but quoted in mediaeval commentaries.',
      mr: 'ऋग्वेदाचे दोन ब्राह्मण ग्रंथ पूर्ण उपलब्ध आहेत. ऐतरेय ब्राह्मणात सोमयज्ञ आणि राजसूय अभिषेकाचे वर्णन आहे, तर कौषीतकी ब्राह्मणात रोजचे आणि ऋतूंचे विधी जास्त आहेत. पैंगी हा तिसरा ब्राह्मण लुप्त झाला आहे. जुन्या भाष्यांत त्याचे फक्त उल्लेख मिळतात.'
    },
    yajur: {
      en: 'The Yajurveda’s Brāhmaṇa tradition is dominated by the colossal Śatapatha — the longest text of the Vedic prose canon — preserved in two recensions, Mādhyandina and Kāṇva. Alongside it stands the Taittirīya Brāhmaṇa of the Black-Yajurveda south. Two other Kṛṣṇa-Yajurveda Brāhmaṇas (Maitrāyaṇī and Kāṭhaka) are partly embedded in their Saṃhitās or survive only in fragments.',
      mr: 'यजुर्वेदाचा शतपथ ब्राह्मण हा वेदातल्या गद्याचा सर्वांत मोठा ग्रंथ आहे. तो माध्यंदिन आणि काण्व अशा दोन शाखांत मिळतो. कृष्ण यजुर्वेदाचा मुख्य ब्राह्मण म्हणजे तैत्तिरीय. मैत्रायणी शाखेत स्पष्टीकरण संहितेतच आहे, आणि काठक ब्राह्मणाचे फक्त तुकडे उरले आहेत.'
    },
    sama: {
      en: 'The Sāmaveda has more Brāhmaṇas than any other Veda, eight in the Kauthuma line alone. Most are short, technical works on the chant. The Jaiminīya Brāhmaṇa belongs to a separate school; it is long and very rich in stories.',
      mr: 'सर्वाधिक ब्राह्मण ग्रंथ सामवेदाचे आहेत. एकट्या कौथुम परंपरेतच आठ आहेत. त्यांपैकी बहुतेक छोटे आहेत आणि सामगानाची तांत्रिक माहिती देतात. जैमिनीय ब्राह्मण वेगळ्या शाखेचा आहे. तो मोठा आहे आणि जुन्या कथांनी भरलेला आहे.'
    },
    atharva: {
      en: 'The Atharvaveda has only one surviving Brāhmaṇa, the Gopatha. It is late, quotes a great deal from other texts, and argues openly that its own Veda is the highest. In places it reads more like a treatise than a ritual manual.',
      mr: 'अथर्ववेदाचा गोपथ हा एकच ब्राह्मण उपलब्ध आहे. तो उशिराचा आहे आणि इतर ग्रंथांतली बरीच वाक्ये उद्धृत करतो. आपलाच वेद सर्वांत श्रेष्ठ आहे, असे तो उघडपणे मांडतो.'
    }
  };

  const intro = intros[vedaId]?.[lang as 'en' | 'mr'] || '';

  return (
    <div className="samhita-sub-panel">
      <p className="samhita-intro">{intro}</p>

      <nav className="samhita-tabs-nav" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'brahmanas'}
          className={`samhita-tab-btn ${subTab === 'brahmanas' ? 'is-active' : ''}`}
          onClick={() => setSubTab('brahmanas')}
        >
          {lang === 'mr' ? 'ब्राह्मण ग्रंथ' : 'Brāhmaṇa texts'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'passages'}
          className={`samhita-tab-btn ${subTab === 'passages' ? 'is-active' : ''}`}
          onClick={() => setSubTab('passages')}
        >
          {lang === 'mr' ? 'महत्त्वाच्या कथा आणि विधी' : 'Key Passages & Rites'}
        </button>
      </nav>

      {subTab === 'brahmanas' ? (
        <div className="shakha-grid">
          {brahmanas.map((b, i) => (
            <ShakhaCard key={i} shakha={b} lang={lang} />
          ))}
        </div>
      ) : (
        <div className="sukta-list">
          {passages.map((p, i) => (
            <KeySuktaCard key={i} sukta={p} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}

function AranyakaSubPanel({ vedaId, lang }: { vedaId: string; lang: string }) {
  const [subTab, setSubTab] = useState<'aranyakas' | 'passages'>('aranyakas');

  const aranyakas = ARANYAKAS_DATA[vedaId] || [];
  const passages = ARANYAKA_PASSAGES_DATA[vedaId] || [];

  const intros: Record<string, { en: string; mr: string }> = {
    rig: {
      en: 'The Rigveda preserves two Āraṇyakas in full: the Aitareya, in five books, the second of which contains the Aitareya Upaniṣad, and the Kauṣītaki, in fifteen chapters, with the Kauṣītaki Upaniṣad inside it. Here the line between Āraṇyaka and Upaniṣad is not a sharp one.',
      mr: 'ऋग्वेदाची दोन आरण्यके पूर्ण उपलब्ध आहेत. ऐतरेय आरण्यकाचे पाच भाग आहेत आणि त्यातल्या दुसऱ्या भागात ऐतरेय उपनिषद आहे. कौषीतकी आरण्यकाचे पंधरा अध्याय आहेत आणि त्यातच कौषीतकी उपनिषद आहे. त्यामुळे आरण्यक कुठे संपते आणि उपनिषद कुठे सुरू होते, हे इथे ठळकपणे दिसत नाही.'
    },
    yajur: {
      en: 'In the Yajurveda the Āraṇyaka layer is well developed. The Śukla line has the Bṛhad-āraṇyaka, which closes the Śatapatha Brāhmaṇa and is itself an Upaniṣad. The Kṛṣṇa line has the Taittirīya Āraṇyaka in ten prapāṭhakas (containing both the Taittirīya and the Mahānārāyaṇa Upaniṣads). The Maitrāyaṇī school has no separate Āraṇyaka, and the Kāṭhaka survives only in part.',
      mr: 'यजुर्वेदात आरण्यकांचा भाग मोठा आहे. शुक्ल परंपरेतले बृहदारण्यक हा शतपथ ब्राह्मणाचा शेवट आहे आणि तेच उपनिषदही आहे. कृष्ण परंपरेतल्या तैत्तिरीय आरण्यकाचे दहा प्रपाठक आहेत, आणि त्यात तैत्तिरीय व महानारायण ही उपनिषदे आहेत. काठक आरण्यकाचा काही भागच टिकला आहे.'
    },
    sama: {
      en: 'The Sāmaveda has one clearly preserved Āraṇyaka, the Talavakāra (the Jaiminīya Upaniṣad Brāhmaṇa), which contains the Kena Upaniṣad. The larger Kauthuma and Rāṇāyanīya line has no separate Āraṇyaka; the opening of the Chāndogya Upaniṣad does the work of one.',
      mr: 'सामवेदाचे तलवकार हे एकच आरण्यक निश्चितपणे उपलब्ध आहे. त्याला जैमिनीय उपनिषद ब्राह्मण असेही म्हणतात, आणि केन उपनिषद त्यातच आहे. कौथुम आणि राणायनीय परंपरेत वेगळे आरण्यक नाही. तिथे छान्दोग्य उपनिषदाचा सुरुवातीचा भागच त्याची जागा घेतो.'
    },
    atharva: {
      en: 'Alone among the four, the Atharvaveda has no surviving Āraṇyaka. After the Gopatha Brāhmaṇa come its three well-known Upaniṣads, the Muṇḍaka, Māṇḍūkya and Praśna. Whether there never was an Āraṇyaka or it was lost is not known.',
      mr: 'चार वेदांपैकी फक्त अथर्ववेदाचे आरण्यक उपलब्ध नाही. गोपथ ब्राह्मणानंतर थेट मुंडक, मांडूक्य आणि प्रश्न ही उपनिषदे येतात. आरण्यक मुळातच नव्हते की ते हरवले, हे माहीत नाही.'
    }
  };

  const intro = intros[vedaId]?.[lang as 'en' | 'mr'] || '';

  return (
    <div className="samhita-sub-panel">
      <p className="samhita-intro">{intro}</p>

      <nav className="samhita-tabs-nav" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'aranyakas'}
          className={`samhita-tab-btn ${subTab === 'aranyakas' ? 'is-active' : ''}`}
          onClick={() => setSubTab('aranyakas')}
        >
          {lang === 'mr' ? 'आरण्यक ग्रंथ' : 'Āraṇyaka texts'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'passages'}
          className={`samhita-tab-btn ${subTab === 'passages' ? 'is-active' : ''}`}
          onClick={() => setSubTab('passages')}
        >
          {lang === 'mr' ? 'महत्त्वाचे विचार आणि उतारे' : 'Key Vidyās & Passages'}
        </button>
      </nav>

      {subTab === 'aranyakas' ? (
        <div className="shakha-grid">
          {aranyakas.map((a, i) => (
            <ShakhaCard key={i} shakha={a} lang={lang} />
          ))}
        </div>
      ) : (
        <div className="sukta-list">
          {passages.map((p, i) => (
            <KeySuktaCard key={i} sukta={p} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}

function UpanishadSubPanel({ vedaId, lang }: { vedaId: string; lang: string }) {
  const [subTab, setSubTab] = useState<'upanishads' | 'passages'>('upanishads');

  const upanishads = UPANISHADS_DATA[vedaId] || [];
  const passages = UPANISHAD_PASSAGES_DATA[vedaId] || [];

  const intros: Record<string, { en: string; mr: string }> = {
    rig: {
      en: 'The Rigveda has one of the ten principal (mukhya) Upaniṣads, the Aitareya, which stands in the second book of its Āraṇyaka and gives the mahāvākya prajñānaṃ brahma, “consciousness is Brahman”. The Kauṣītaki, chapters three to six of its own Āraṇyaka, is not among the ten but is also old and important.',
      mr: 'दहा मुख्य उपनिषदांपैकी ऐतरेय हे ऋग्वेदाचे आहे. ते ऐतरेय आरण्यकाच्या दुसऱ्या भागात आहे. ‘प्रज्ञानं ब्रह्म’, म्हणजे जाणीव हेच ब्रह्म, हे महावाक्य त्यातलेच आहे. कौषीतकी उपनिषद त्या दहांत नाही, पण तेही जुने आणि महत्त्वाचे आहे.'
    },
    yajur: {
      en: 'The Yajurveda has more Upaniṣads than any other Veda. Four of the ten principal ones are its own: the Bṛhad-āraṇyaka and Īśa in the Śukla branch, the Taittirīya and Kaṭha in the Kṛṣṇa. To these are added the Mahānārāyaṇa, the Śvetāśvatara and the Maitrāyaṇī. The Kaṭha tells the well-loved story of Naciketas.',
      mr: 'सर्वाधिक उपनिषदे यजुर्वेदाची आहेत. दहा मुख्यांपैकी चार त्याची आहेत. बृहदारण्यक आणि ईश ही शुक्ल शाखेची, तर तैत्तिरीय आणि कठ ही कृष्ण शाखेची आहेत. महानारायण, श्वेताश्वतर आणि मैत्रायणी ही उपनिषदेही याच वेदाची आहेत. नचिकेताची प्रसिद्ध गोष्ट कठ उपनिषदात आहे.'
    },
    sama: {
      en: 'The Sāmaveda has two of the principal Upaniṣads, and they are very different. The Chāndogya is long and full of stories, and is the home of “tat tvam asi”, “you are that”. The Kena is short, and asks by whom the mind is sent forth.',
      mr: 'सामवेदाची दोन मुख्य उपनिषदे आहेत आणि ती एकमेकांपेक्षा फार वेगळी आहेत. छान्दोग्य मोठे आहे आणि कथांनी भरलेले आहे. ‘तत्त्वमसि’ (ते तूच आहेस) हे वाक्य त्यातलेच आहे. केन छोटे आहे. मन कोणाच्या प्रेरणेने धावते, हा प्रश्न ते विचारते.'
    },
    atharva: {
      en: 'The Atharvaveda has three of the ten principal Upaniṣads: the Muṇḍaka (with the two birds and satyam eva jayate), the Māṇḍūkya of twelve short passages, on which an early work of Advaita is based, and the Praśna of the six questions. Many later Upaniṣads of particular traditions are also placed under it.',
      mr: 'दहा मुख्य उपनिषदांपैकी तीन अथर्ववेदाची आहेत. मुंडकात दोन पक्ष्यांचा मंत्र आणि ‘सत्यमेव जयते’ आहे. मांडूक्यात फक्त बारा मंत्र आहेत, आणि प्रश्न उपनिषदात सहा प्रश्नांची उत्तरे आहेत. नंतरच्या पंथांची अनेक छोटी उपनिषदेही याच वेदाशी जोडली आहेत.'
    }
  };

  const intro = intros[vedaId]?.[lang as 'en' | 'mr'] || '';

  return (
    <div className="samhita-sub-panel">
      <p className="samhita-intro">{intro}</p>

      <nav className="samhita-tabs-nav" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'upanishads'}
          className={`samhita-tab-btn ${subTab === 'upanishads' ? 'is-active' : ''}`}
          onClick={() => setSubTab('upanishads')}
        >
          {lang === 'mr' ? 'उपनिषदे' : 'Upaniṣads'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'passages'}
          className={`samhita-tab-btn ${subTab === 'passages' ? 'is-active' : ''}`}
          onClick={() => setSubTab('passages')}
        >
          {lang === 'mr' ? 'महावाक्ये आणि मुख्य उतारे' : 'Mahāvākyas & Key Passages'}
        </button>
      </nav>

      {subTab === 'upanishads' ? (
        <div className="shakha-grid">
          {upanishads.map((u, i) => (
            <ShakhaCard key={i} shakha={u} lang={lang} />
          ))}
        </div>
      ) : (
        <div className="sukta-list">
          {passages.map((p, i) => (
            <KeySuktaCard key={i} sukta={p} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}

const STRATA_EN = [
  { id: 'samhita', name: 'Saṃhitā', deva: 'संहिता', gloss: 'The mantra-collection itself. Hymns, formulae, chants — the body of the text as the priest performs it.' },
  { id: 'brahmana', name: 'Brāhmaṇa', deva: 'ब्राह्मण', gloss: 'Prose treatises that gloss the rite — its meaning, the legend behind each act, the cosmic correspondence each gesture intends.' },
  { id: 'aranyaka', name: 'Āraṇyaka', deva: 'आरण्यक', gloss: 'The “forest” books, for the practitioner who has withdrawn from the village rite — a transitional layer between ritual and inner contemplation.' },
  { id: 'upanishad', name: 'Upaniṣad', deva: 'उपनिषद्', gloss: 'The “sitting-down-near” — dialogue at the close of each Veda. Turns from the offered fire outward to the fire of the self.' },
];

const STRATA_MR = [
  { id: 'samhita', name: 'संहिता', deva: 'संहिता', gloss: 'हा मूळ मंत्रांचा संग्रह आहे. यज्ञात पुरोहित जी सूक्ते आणि मंत्र म्हणतात, ते यात आहेत.' },
  { id: 'brahmana', name: 'ब्राह्मण', deva: 'ब्राह्मण', gloss: 'हे यज्ञ समजावून सांगणारे गद्य ग्रंथ आहेत. विधीचा अर्थ काय, त्यामागची कथा कोणती आणि त्याचा विश्वाशी संबंध काय, हे ते सांगतात.' },
  { id: 'aranyaka', name: 'आरण्यक', deva: 'आरण्यक', gloss: 'हे अरण्यात, म्हणजे गावापासून दूर राहून शिकायचे ग्रंथ आहेत. विधीकडून चिंतनाकडे नेणारा हा मधला टप्पा आहे.' },
  { id: 'upanishad', name: 'उपनिषद', deva: 'उपनिषद्', gloss: 'उपनिषद म्हणजे गुरूंच्या जवळ बसून शिकणे. वेदाच्या शेवटी येणारे हे संवाद बाहेरच्या यज्ञाकडून स्वतःच्या आत्म्याकडे वळतात.' },
];

function VedaTabs() {
  const [active, setActive] = useState('rig');

  // The explorer cards above hand a Veda over to these in-depth tabs.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id) setActive(id);
    };
    window.addEventListener('vedas:select', onSelect);
    return () => window.removeEventListener('vedas:select', onSelect);
  }, []);
  const [activeStratum, setActiveStratum] = useState<string | null>(null);
  const { lang, t } = useLanguage();

  const VEDAS = lang === 'mr' ? VEDAS_MR : VEDAS_EN;
  const STRATA = lang === 'mr' ? STRATA_MR : STRATA_EN;

  const veda = VEDAS.find((v) => v.id === active)!;

  // Refs for scroll-on-expand UX: when a stratum tile is opened, scroll the
  // expanded sub-panel into view; the "Back" button inside the panel scrolls
  // back to the strata-grid. Especially important on mobile where the tiles
  // and the expanded panel don't fit in a single viewport.
  const detailsRef = useRef<HTMLDivElement>(null);
  const strataGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeStratum && detailsRef.current) {
      // Wait a frame so layout/transition has applied
      requestAnimationFrame(() => {
        detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [activeStratum, active]);

  const handleBackToStrata = () => {
    strataGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleVedaChange = (id: string) => {
    setActive(id);
    setActiveStratum(null); // Reset active stratum detail on Veda change
  };

  return (
    <div className="veda-tabs">
      <nav className="veda-tab-nav" role="tablist">
        {VEDAS.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={active === v.id}
            className={`veda-tab ${active === v.id ? 'is-active' : ''}`}
            onClick={() => handleVedaChange(v.id)}
          >
            {distinctDeva(v.deva, v.title) && (<span className="veda-tab-de deva-only">{v.deva}</span>)}
            <span className="veda-tab-en">{v.title}</span>
            <span className="veda-tab-ep">{v.epithet}</span>
          </button>
        ))}
      </nav>

      <article className="veda-panel" key={veda.id}>
        <div className="veda-panel-l">
          <div className="eyebrow">
            {lang === 'mr'
              ? `वेद ${'१२३४'[VEDAS.findIndex((v) => v.id === active)]} / ४`
              : `№ 0${VEDAS.findIndex((v) => v.id === active) + 1} of 4 · Veda`}
          </div>
          <h2 style={{ fontSize: 'clamp(2.4rem, 4vw, 3.4rem)', fontStyle: 'italic', fontWeight: 500, margin: '0.7rem 0 0.4rem' }}>{veda.title}</h2>
          {distinctDeva(veda.deva, veda.title) && (<div className="deva-only" style={{ fontFamily: 'var(--font-deva)', fontSize: '1.8rem', color: 'var(--maroon)', lineHeight: 1.4 }}>{veda.deva}</div>)}
          <p style={{ marginTop: '1rem', color: 'var(--ink-soft)', fontSize: '1.05rem' }}>{veda.summary}</p>

          <dl className="kv">
            <div className="kv-row">
              <dt>{t('detail.recension')}</dt>
              <dd>{veda.meta.join(' · ')}</dd>
            </div>
            <div className="kv-row">
              <dt>{t('detail.officiant')}</dt>
              <dd>{veda.priests}</dd>
            </div>
            <div className="kv-row">
              <dt>{t('detail.period')}</dt>
              <dd>{lang === 'mr' ? 'सुमारे इ.स.पू. १५०० ते ६०० (अंदाज)' : 'c. 1500 – 600 BCE (estimated)'}</dd>
            </div>
          </dl>
        </div>
        <aside className="veda-panel-r">
          <div className="eyebrow" style={{ color: 'var(--gold-deep)' }}>{t('detail.the_opening')}</div>
          <div className="veda-shloka">
            <div className="deva-line deva-only">
              {veda.opening.deva.split('\n').map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
            {lang === 'en' && (
              <div className="translit-line">
                {transliterate(veda.opening.deva).split('\n').map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
            )}
            <p className="trans">{veda.opening.trans}</p>
            <div className="cite">{veda.opening.cite}</div>
          </div>
        </aside>
      </article>

      <div className="veda-strata">
        <div className="eyebrow" style={{ marginBottom: '1rem' }}><Glyph /> {t('detail.strata')}</div>
        <div className="strata-grid" ref={strataGridRef}>
          {STRATA.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={`stratum ${activeStratum === s.id ? 'is-active' : ''}`}
              onClick={() => setActiveStratum(activeStratum === s.id ? null : s.id)}
            >
              <div className="stratum-no">{['I', 'II', 'III', 'IV'][i]}</div>
              <div>
                <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, margin: 0 }}>{s.name}</h4>
                {distinctDeva(s.deva, s.name) && (<div className="deva-only" style={{ fontFamily: 'var(--font-deva)', color: 'var(--maroon)', marginTop: 2 }}>{s.deva}</div>)}
                <p style={{ marginTop: '0.6rem', fontSize: '0.94rem', color: 'var(--ink-soft)' }}>{s.gloss}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeStratum && veda.strataDetails[activeStratum] && (
        <div className="stratum-details-panel" ref={detailsRef}>
          <CornerOrn className="tl" />
          <CornerOrn className="tr" />
          <CornerOrn className="bl" />
          <CornerOrn className="br" />
          <button
            type="button"
            className="stratum-back"
            onClick={handleBackToStrata}
            aria-label={lang === 'mr' ? 'वेदांच्या चार स्तरांकडे परत' : 'Back to strata'}
          >
            <span aria-hidden="true">←</span>{' '}
            {lang === 'mr' ? 'वेदांच्या चार स्तरांकडे परत' : 'Back to strata'}
          </button>
          <div className="panel-header">
            <span className="eyebrow" style={{ color: 'var(--maroon)' }}>
              {t('detail.strata')} · {STRATA.find(s => s.id === activeStratum)?.name}
            </span>
            <h3>
              {distinctDeva(veda.strataDetails[activeStratum].deva, veda.strataDetails[activeStratum].title) && (
                <span className="deva-only" style={{ fontFamily: 'var(--font-deva)', color: 'var(--maroon)', marginRight: '0.6em' }}>
                  {veda.strataDetails[activeStratum].deva}
                </span>
              )}
              {veda.strataDetails[activeStratum].title}
            </h3>
          </div>
          {activeStratum === 'samhita' ? (
            <SamhitaSubPanel vedaId={active} lang={lang} />
          ) : activeStratum === 'brahmana' ? (
            <BrahmanaSubPanel vedaId={active} lang={lang} />
          ) : activeStratum === 'aranyaka' ? (
            <AranyakaSubPanel vedaId={active} lang={lang} />
          ) : activeStratum === 'upanishad' ? (
            <UpanishadSubPanel vedaId={active} lang={lang} />
          ) : (
            <ul className="details-list">
              {veda.strataDetails[activeStratum].details.map((detail, idx) => (
                <li key={idx}>
                  {detail.includes(' — ') ? (
                    <>
                      <strong>{detail.split(' — ')[0]}</strong> — {detail.split(' — ')[1]}
                    </>
                  ) : (
                    detail
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default function VedasView({ contexts }: { contexts: TopicContexts }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const { lang, t } = useLanguage();

  const deepDive = (id: string) => {
    window.dispatchEvent(new CustomEvent('vedas:select', { detail: id }));
    // While following a path the deeper material is folded away; open it before scrolling to it.
    window.dispatchEvent(new Event('gd:open-deeper'));
    window.setTimeout(() => document.getElementById('vedas-deep')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  return (
    <>
      <section className="sec-hero">
        <div className="shell sec-hero-inner">
          <div className="sec-hero-copy">
            <div className="sec-crumb">
              <Link href="/library/" style={{ color: 'inherit', borderBottom: 0 }}>{t('detail.library')}</Link>
              <span className="sep">→</span>
              <span>{lang === 'mr' ? 'श्रुती' : 'Śruti'}</span>
              <span className="sep">→</span>
              <span className="cur">{lang === 'mr' ? 'चार वेद' : 'The Four Vedas'}</span>
            </div>
            <span className="deva-only">चत्वारि वेदाः</span>
            <h1>{lang === 'mr' ? 'चार वेद' : 'The Four Vedas'}</h1>
            {lang === 'mr' ? (
              <p className="lede">
                ऋग्वेद, यजुर्वेद, सामवेद आणि अथर्ववेद. हे चार संग्रह तीन हजार वर्षे तोंडपाठ जपले गेले. प्रत्येकात चार थर आहेत, बाहेरच्या यज्ञापासून आतल्या प्रश्नापर्यंत: <em>संहिता, ब्राह्मणे, आरण्यके आणि उपनिषदे.</em>
              </p>
            ) : (
              <p className="lede">
                Ṛg, Yajur, Sāma and Atharva: four collections, kept by heart for some three thousand years. Each has four layers and leads from the outer rite to the inner question: <em>saṃhitā, brāhmaṇa, āraṇyaka, upaniṣad.</em>
              </p>
            )}
            <p className="verse-to-cards">
              <Link href="/vedas/suktas/">{lang === 'mr' ? 'महत्त्वाची सूक्ते, प्रत्येक ऋचेच्या अर्थासह →' : 'Major hymns, with the meaning of every verse →'}</Link>
            </p>
          </div>
          <div className="sec-hero-img-wrap">
            <img
              src={`${basePath}/corpus-vedas.webp`}
              alt="The Four Vedas"
              fetchPriority="high"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
            />
          </div>
        </div>
      </section>

      <TopicWorld
        ctx={contexts[lang]!}
        glance={<OneFireFourPriests />}
        source={null}
        workingLabel={lang === 'mr' ? 'चार वेद' : 'The four Vedas'}
        working={(
          <>
      <SectionExplorer embedded onDeepDive={deepDive} />

      <GuidedDeeper>
        <section id="vedas-deep" className="frame">
          <div className="shell">
            <div className="frame-hd">
              <div className="title-block">
                <div className="eyebrow"><Glyph /> {t('vx.deep_eyebrow')}</div>
                <h2>{t('vx.deep_title')}</h2>
              </div>
            </div>
            <VedaTabs />
          </div>
        </section>
      </GuidedDeeper>
          </>
        )}
      />
    </>
  );
}
