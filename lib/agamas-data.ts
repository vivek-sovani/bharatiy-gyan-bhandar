export type AgamaConcept = {
  name: string;
  deva: string;
  desc: string;
};

export type AgamaSubdivision = {
  name: string;
  desc: string;
};

export type AgamaVerse = {
  deva: string;
  translit: string;
  trans: string;
  cite: string;
};

export interface AgamaDetails {
  id: string;
  title: string;
  deva: string;
  deity: string;
  texts: string;
  focus: string;
  subdivisions: AgamaSubdivision[];
  concepts: AgamaConcept[];
  explanation: string[];
  verse: AgamaVerse;
}

export const AGAMAS_DETAILS: Record<string, AgamaDetails> = {
  shaiva: {
    id: 'shaiva',
    title: 'Śaiva-āgama',
    deva: 'शैव आगम',
    deity: 'Śiva',
    texts: '28 Siddhānta Āgamas, the Bhairava Tantras, Śiva-sūtra',
    focus: 'The books of those who worship Śiva. They speak of temples and of ash, of kings’ rites and of silence between two breaths. All of them ask one thing: how does the bound soul become free?',
    subdivisions: [
      { name: 'Pāśupata', desc: 'The oldest known Śaiva order. Its ascetics wore ash and went looking for insults.' },
      { name: 'Śaiva-siddhānta', desc: 'The path of initiation and temple worship. God and soul are alike, yet two.' },
      { name: 'Trika of Kashmir', desc: 'There is only one consciousness, and you are it. Vasugupta, Utpaladeva and Abhinavagupta are its teachers.' },
      { name: 'Vīraśaiva', desc: 'A liṅga on every body, songs in Kannada, and little patience with caste and show.' }
    ],
    concepts: [
      { name: 'Owner, animal, rope', deva: 'पति · पशु · पाश', desc: 'Śiva, the soul, and that which ties it. The whole teaching in three words.' },
      { name: 'Thirty-six levels', deva: 'षट्त्रिंशत् तत्त्व', desc: 'The steps from earth up to Śiva. Worship climbs them one by one.' },
      { name: 'The descent of grace', deva: 'शक्तिपात', desc: 'Nobody can force freedom. It falls upon you, gently or like lightning.' }
    ],
    explanation: [
      'A complete Śaiva Āgama has four “feet”: knowledge, yoga, rites and conduct. In most of those that have come down to us the part on rites is by far the longest, since that is what a priest needs every day.',
      'Alongside temple worship there were always people who went inward. The masters of Kashmir took the same rites and read them as movements of the mind.'
    ],
    verse: {
      deva: 'चैतन्यमात्मा ॥\nज्ञानं बन्धः ॥',
      translit: 'caitanyam ātmā ||\njñānaṃ bandhaḥ ||',
      trans: 'Consciousness is the self. Limited knowledge is the bond.',
      cite: 'Śiva-sūtra · 1.1–1.2'
    }
  },
  vaishnava: {
    id: 'vaishnava',
    title: 'Vaiṣṇava-āgama',
    deva: 'वैष्णव आगम',
    deity: 'Viṣṇu / Nārāyaṇa',
    texts: 'Pāñcarātra saṃhitās, Vaikhānasa handbooks',
    focus: 'The books by which Viṣṇu’s temples are run. They tell how to wake him, bathe him, feed him and take him out, and they explain why the lord of the universe should agree to all this.',
    subdivisions: [
      { name: 'Pāñcarātra', desc: 'Initiation, the four vyūhas and a rich calendar of festivals. Followed at Śrīraṅgam and Kāñcī.' },
      { name: 'Vaikhānasa', desc: 'Hereditary priests who trace themselves to the sage Vikhanas and use many Vedic mantras. Followed at Tirumala.' }
    ],
    concepts: [
      { name: 'Descent as an image', deva: 'अर्चावतार', desc: 'God does not stand for something in the image. He is there.' },
      { name: 'Five parts of the day', deva: 'पञ्चकाल', desc: 'Approach, gathering, worship, study and yoga. The whole day becomes service.' },
      { name: 'Four unfoldings', deva: 'चतुर्व्यूह', desc: 'Vāsudeva, Saṃkarṣaṇa, Pradyumna and Aniruddha. In story they are Kṛṣṇa, his brother, son and grandson.' }
    ],
    explanation: [
      'Tradition counts 108 saṃhitās of the Pāñcarātra, but the lists give more than two hundred names. Only a part of them has survived.',
      'The mantra of eight syllables, oṃ namo nārāyaṇāya, is given at initiation. The story goes that Rāmānuja climbed a temple tower and told it to everybody.'
    ],
    verse: {
      deva: 'ॐ नमो नारायणाय ॥',
      translit: 'oṃ namo nārāyaṇāya ||',
      trans: 'Oṃ, I bow to Nārāyaṇa.',
      cite: 'The mantra of eight syllables'
    }
  },
  shakta: {
    id: 'shakta',
    title: 'Śākta-tantra',
    deva: 'शाक्त तन्त्र',
    deity: 'Śakti: Kālī, Tripurasundarī, Durgā',
    texts: 'Devī-māhātmya, Saundarya-laharī, Tantrasāra',
    focus: 'The books of those for whom God is a mother. She is the power by which everything moves, and the world is her body. They worship her with sound, with diagrams, with gestures and with songs.',
    subdivisions: [
      { name: 'Śrīkula', desc: 'The family of the gentle Goddess, Lalitā Tripurasundarī. Her sign is the Śrī-cakra, and her home is above all the south.' },
      { name: 'Kālīkula', desc: 'The family of the fierce Goddess, of Kālī and Tārā. Its home is above all Bengal and Assam.' }
    ],
    concepts: [
      { name: 'Śrī-cakra', deva: 'श्रीचक्र', desc: 'Nine large triangles cross one another and form forty-three small ones. The Goddess sits at the central point.' },
      { name: 'Kuṇḍalinī', deva: 'कुण्डलिनी', desc: 'The power that sleeps in the body like a coiled snake. Practice wakes her, and she rises to meet Śiva.' },
      { name: 'Ten Mahāvidyās', deva: 'दश महाविद्या', desc: 'Ten forms of the Goddess, from Kālī to Kamalā. One is beautiful, one is old, and one holds her own head.' }
    ],
    explanation: [
      'Śāktas and Śaivas share a great deal. Many Tantras are a conversation between the two, in which one asks and the other explains.',
      'In the fierce picture there is a simple question. Can you also love the side of life that frightens you: age, loss and death? Whoever can is no longer afraid.'
    ],
    verse: {
      deva: 'शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुम् ।\nन चेदेवं देवो न खलु कुशलः स्पन्दितुमपि ॥',
      translit: 'śivaḥ śaktyā yukto yadi bhavati śaktaḥ prabhavitum |\nna ced evaṃ devo na khalu kuśalaḥ spanditum api ||',
      trans: 'Only when Śiva is joined with Śakti is he able to create. Without her the god cannot even stir.',
      cite: 'Saundarya-laharī · 1'
    }
  },
};
