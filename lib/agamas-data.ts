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
    texts: 'Pāñcarātra Saṃhitās (Ahirbudhnya, Jayākhya), Vaikhānasa Sūtras',
    focus: 'Temple architecture, image consecration, five-fold daily worship, and cosmic emanations',
    subdivisions: [
      { name: 'Pāñcarātra', desc: 'The esoteric tradition based on the theory of five-fold daily duties and the cosmic manifestations (Vyūhas) of Viṣṇu.' },
      { name: 'Vaikhānasa', desc: 'The orthodox priestly lineage that blends Vedic domestic fire rituals with Āgamic temple image worship.' }
    ],
    concepts: [
      { name: 'Arcā-avatāra (Image Incarnation)', deva: 'अर्चावतार', desc: 'The belief that the supreme Lord fully manifests his presence within a properly consecrated temple image (pratimā).' },
      { name: 'Pañcakāla-pūjā', deva: 'पञ्चकालपूजा', desc: 'The division of the day into five periods for spiritual acts: approach, preparation, offering, self-study, and meditation.' },
      { name: 'Vyūha Theory', deva: 'व्यूहवाद', desc: 'The four cosmic emanations through which Viṣṇu projects the universe: Vāsudeva, Saṃkarṣaṇa, Pradyumna, and Aniruddha.' }
    ],
    explanation: [
      'The Vaiṣṇava Āgamas govern the design, construction, daily worship, and theology of Viṣṇu temples. Divided into the Pāñcarātra and Vaikhānasa traditions, they provide the technical rules for everything from building a temple\'s gateway (gopura) to preparing daily food offerings.',
      'A core concept of Vaiṣṇava Āgama is the Arcā-avatāra—the temple image is not treated as a mere symbol, but as a living incarnation of Viṣṇu, who voluntarily subjects himself to material form out of love for his devotees. Daily liturgy is structured as serving a royal guest, ensuring that the temple functions as a physical anchor for cosmic energy.'
    ],
    verse: {
      deva: 'ॐ नमो नारायणाय ॥\nयन्मङ्गलमुपायज्ञैर्देवानां हितकाम्यया ॥',
      translit: 'oṃ namo nārāyaṇāya ||\nyanmaṅgalamupāyajñairdevānāṃ hitakāmyayā ||',
      trans: 'Om, salutations to Nārāyaṇa. That which is auspicious, prescribed by the sages for the welfare of the gods...',
      cite: 'Vaiṣṇava Liturgy · Aṣṭākṣara & Saṃhitā Paraphrase'
    }
  },
  shakta: {
    id: 'shakta',
    title: 'Śākta-tantra',
    deva: 'शाक्त तन्त्र',
    deity: 'Śakti / Tripura Sundarī / Kālī',
    texts: 'Saundarya-laharī, Śāradā-tilaka, Tantrasāra',
    focus: 'Awakening energy, yantra meditation, mantra science, and cosmic non-dualism',
    subdivisions: [
      { name: 'Śrī-vidyā (Samayācāra)', desc: 'The refined, internal, and meditative path focusing on Tripura Sundarī, the Śrī-cakra, and quiet visualization.' },
      { name: 'Kālī-kula (Kaulācāra)', desc: 'The dynamic, external, and direct path centered on Kālī, seeking transformation through intense, immediate experience.' }
    ],
    concepts: [
      { name: 'Śrī-cakra (Sacred Yantra)', deva: 'श्रीचक्र', desc: 'The geometric diagram of nine interlocking triangles representing the cosmic union of Śiva and Śakti.' },
      { name: 'Kundalinī-Yoga', deva: 'कुण्डलिनी', desc: 'The system of awakening the dormant spiritual energy coiled at the base of the spine, drawing it up through the six cakras.' },
      { name: 'Daśa-Mahāvidyā', deva: 'दशमहाविद्या', desc: 'The ten aspects of cosmic knowledge manifested as ten distinct forms of the Goddess (e.g. Kālī, Tārā, Sundarī).' }
    ],
    explanation: [
      'Śākta Tantra (or Āgama) centers on the worship of Śakti, the Goddess, as the dynamic, supreme reality. It teaches that the universe is the self-projection of the Goddess, and that the material world is not an illusion to be escaped, but a manifestation of divine energy.',
      'The tradition is deeply experiential, relying on the triad of Mantra (sacred sound), Yantra (geometric diagrams), and Mudrā (ritual gestures). Its primary visual representation is the Śrī-cakra—a map of both the human body and the universe—while its primary energetic practice is Kundalinī-Yoga, which seeks to merge individual energy with cosmic consciousness at the crown of the head.'
    ],
    verse: {
      deva: 'शिवः शक्त्या युक्तो यदि भवति शक्तः प्रभवितुम् ।\nन चेदेवं देवो न खलु कुशलः स्पन्दितुमपि ॥',
      translit: 'śivaḥ śaktyā yukto yadi bhavati śaktaḥ prabhavitum |\nna cedevaṃ devo na khalu kuśalaḥ spanditumapi ||',
      trans: 'Śiva, only when joined with Śakti, is able to create. Otherwise, the Lord is not even able to stir or vibrate.',
      cite: 'Saundarya-laharī · 1'
    }
  }
};
