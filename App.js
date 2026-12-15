import React, { useState, useEffect } from 'react';
import{ View, Text, ScrollView, Pressable } from 'react-native';


const translations = {
  ar: {
    subtitle: 'صدقة جارية على روح',
    title: 'نور على روح أبي',
    father: 'محمد جاهر رحمه الله',
    languages: ['العربية', 'Français', 'English'],
    fatiha: 'سورة الفاتحة',
    fatihaMeaning: 'معاني سورة الفاتحة',
    meaning: [
      'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      'الرَّحْمَٰنِ الرَّحِيمِ',
      'مَالِكِ يَوْمِ الدِّينِ',
      'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
      'غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'
    ],
    duaTitle: 'دعاء للوالد',
    firstDua: 'اللهم اغفر له وارحمه واجعل قبره روضة من رياض الجنة.',
    quran: '📖 القرآن الكريم',
    adhkarSection: '🌙 الأذكار',
    duaSection: '🤲 الأدعية',
    adhkarTitle: 'أذكار مباركة',
    adhkar: [
      'سبحان الله',
      'الحمد لله',
      'لا إله إلا الله',
      'الله أكبر',
      'أستغفر الله العظيم',
      'اللهم صل وسلم على نبينا محمد'
    ],
    fatherDuas: [
      'اللهم اغفر له وارحمه وعافه واعف عنه.',
      'اللهم نوّر قبره وآنس وحشته واجعل قبره روضة من رياض الجنة.',
      'اللهم أسكنه فسيح جناتك واجمعنا به في الفردوس الأعلى.',
      'اللهم اجعل ما قدمه من خير في ميزان حسناته.'
    ],
    tasbih: 'سبحان الله وبحمده',
    count: 'سبّح +',
    reset: 'إعادة العداد',
    footer: 'اللهم اجعل ثوابه في ميزان حسنات محمد جاهر'
  },

  fr: {
    subtitle: 'Une aumône continue à la mémoire de',
    title: 'Lumière pour l’âme de mon père',
    father: 'Mohammed Jaher, qu’Allah lui fasse miséricorde',
    languages: ['العربية', 'Français', 'English'],
    fatiha: 'Sourate Al-Fatiha',
    fatihaMeaning: 'Sens de la sourate Al-Fatiha',
    meaning: [
      'Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.',
      'Louange à Allah, Seigneur de l’univers.',
      'Le Tout Miséricordieux, le Très Miséricordieux.',
      'Maître du Jour de la rétribution.',
      'C’est Toi seul que nous adorons, et c’est Toi seul dont nous implorons secours.',
      'Guide-nous dans le droit chemin.',
      'Le chemin de ceux que Tu as comblés de faveurs.',
      'Non pas de ceux qui ont encouru Ta colère, ni des égarés.'
    ],
    duaTitle: 'Invocation pour mon père',
    firstDua: 'Ô Allah, pardonne-lui, fais-lui miséricorde et fais de sa tombe un jardin du Paradis.',
    quran: '📖 Le Saint Coran',
    adhkarSection: '🌙 Invocations',
    duaSection: '🤲 Prières',
    adhkarTitle: 'Invocations bénies',
    adhkar: [
      'Gloire à Allah',
      'Louange à Allah',
      'Il n’y a de divinité qu’Allah',
      'Allah est le plus grand',
      'Je demande pardon à Allah le Tout-Puissant',
      'Ô Allah, prie et salue notre prophète Mohammed'
    ],
    fatherDuas: [
      'Ô Allah, pardonne-lui, fais-lui miséricorde, préserve-le et absous-le.',
      'Ô Allah, illumine sa tombe, apaise sa solitude et fais-en un jardin du Paradis.',
      'Ô Allah, accueille-le dans Tes vastes jardins et réunis-nous avec lui au plus haut degré du Paradis.',
      'Ô Allah, place ses bonnes actions dans la balance de ses mérites.'
    ],
    tasbih: 'Gloire à Allah et louange à Lui',
    count: 'Réciter +',
    reset: 'Réinitialiser le compteur',
    footer: 'Ô Allah, place sa récompense dans la balance des bonnes actions de Mohammed Jaher'
  },

  en: {
    subtitle: 'A lasting charity in memory of',
    title: 'Light for My Father’s Soul',
    father: 'Mohammed Jaher, may Allah have mercy on him',
    languages: ['العربية', 'Français', 'English'],
    fatiha: 'Surah Al-Fatiha',
    fatihaMeaning: 'Meaning of Surah Al-Fatiha',
    meaning: [
      'In the name of Allah, the Most Compassionate, the Most Merciful.',
      'All praise is due to Allah, Lord of all worlds.',
      'The Most Compassionate, the Most Merciful.',
      'Master of the Day of Judgment.',
      'You alone we worship, and You alone we ask for help.',
      'Guide us to the straight path.',
      'The path of those You have blessed.',
      'Not those who have earned Your anger, nor those who have gone astray.'
    ],
    duaTitle: 'Prayer for My Father',
    firstDua: 'O Allah, forgive him, have mercy on him, and make his grave a garden from the gardens of Paradise.',
    quran: '📖 The Holy Quran',
    adhkarSection: '🌙 Remembrances',
    duaSection: '🤲 Supplications',
    adhkarTitle: 'Blessed Remembrances',
    adhkar: [
      'Glory be to Allah',
      'All praise is due to Allah',
      'There is no god but Allah',
      'Allah is the Greatest',
      'I seek forgiveness from Almighty Allah',
      'O Allah, send prayers and peace upon our Prophet Muhammad'
    ],
    fatherDuas: [
      'O Allah, forgive him, have mercy on him, grant him well-being and pardon him.',
      'O Allah, illuminate his grave, comfort his loneliness, and make his grave a garden of Paradise.',
      'O Allah, admit him into Your spacious gardens and reunite us with him in the highest Paradise.',
      'O Allah, place his good deeds on the scale of his rewards.'
    ],
    tasbih: 'Glory be to Allah and praise Him',
    count: 'Count +',
    reset: 'Reset counter',
    footer: 'O Allah, place its reward in the scale of Mohammed Jaher’s good deeds'
  }
};

const arabicFatiha = [
  'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
  'الرَّحْمَٰنِ الرَّحِيمِ',
  'مَالِكِ يَوْمِ الدِّينِ',
  'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
  'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
  'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',
  'غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'
];

export default function App() {
  const [count, setCount] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [reminderMessage, setReminderMessage] = useState('');
  const [surahs, setSurahs] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(1);
  const [showSurahList, setShowSurahList] = useState(true);
  const [verses, setVerses] = useState([]);
  const [loadingQuran, setLoadingQuran] = useState(false);
  const [quranError, setQuranError] = useState('');

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then(response => response.json())
      .then(result => {
        if (result.code === 200) {
          setSurahs(result.data);
        } else {
          setQuranError('تعذر تحميل لائحة السور');
        }
      })
      .catch(() => setQuranError('تحققي من اتصال الإنترنت'));
  }, []);

  useEffect(() => {
    setLoadingQuran(true);
    setQuranError('');

    fetch(
      `https://api.alquran.cloud/v1/surah/${selectedSurah}/editions/quran-uthmani,fr.hamidullah,en.sahih`
    )
      .then(response => response.json())
      .then(result => {
        if (result.code === 200) {
          setVerses(result.data);
        } else {
          setQuranError('تعذر تحميل السورة');
        }
      })
      .catch(() => setQuranError('تحققي من اتصال الإنترنت'))
      .finally(() => setLoadingQuran(false));
  }, [selectedSurah]);

  const [lang, setLang] = useState('ar');
  const t = translations[lang];

  const card = {
    backgroundColor: '#1B4035',
    padding: 20,
    borderRadius: 18,
    marginTop: 16
  };

  const heading = {
    color: '#E8D4A5',
    fontSize: 22,
    textAlign: 'center'
  };

  const paragraph = {
    color: '#FFF4DB',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 32
  };

  return (
    <ScrollView
      style={{flex: 1, backgroundColor: '#102E27'}}
      contentContainerStyle={{padding: 22, paddingBottom: 35}}
    >
      <Text style={{color: '#D9C18A', textAlign: 'center'}}>
        {t.subtitle}
      </Text>

      <Text style={{color: '#F7EACB', fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 15}}>
        {t.title}
      </Text>

      <Text style={{color: '#D9C18A', fontSize: 18, textAlign: 'center', margin: 15}}>
        {t.father}
      </Text>

      {/* اختيار اللغة */}
      <View style={{...card, flexDirection: 'row', justifyContent: 'space-around', padding: 10}}>
        {['ar', 'fr', 'en'].map((code, index) => (
          <Pressable
            key={code}
            onPress={() => setLang(code)}
            style={{
              backgroundColor: lang === code ? '#D9C18A' : '#24483B',
              paddingVertical: 12,
              paddingHorizontal: 14,
              borderRadius: 12
            }}
          >
            <Text style={{
              color: lang === code ? '#102E27' : '#FFF4DB',
              fontWeight: 'bold'
            }}>
              {t.languages[index]}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* سورة الفاتحة */}
      <View style={card}>
        <Text style={heading}>📖 {t.fatiha}</Text>
        {arabicFatiha.map((verse, i) => (
          <Text key={i} style={{...paragraph, fontSize: 19}}>
            {verse}
          </Text>
        ))}
        {lang !== 'ar' && (
          <>
            <Text style={{...heading, marginTop: 22}}>
              {t.fatihaMeaning}
            </Text>
            {t.meaning.map((verse, i) => (
              <Text key={i} style={paragraph}>{verse}</Text>
            ))}
          </>
        )}
      </View>

      {/* دعاء الوالد */}
      <View style={card}>
        <Text style={heading}>🤲 {t.duaTitle}</Text>
        <Text style={paragraph}>
          اللهم اغفر له وارحمه واجعل قبره روضة من رياض الجنة.
        </Text>
        {lang !== 'ar' && (
          <Text style={paragraph}>{t.firstDua}</Text>
        )}
      </View> 
      
      
            {/* القرآن الكريم */}
      <View style={card}>
        <Text style={heading}>📖 القرآن الكريم</Text>

        {loadingQuran && (
          <Text style={paragraph}>جارٍ تحميل السورة...</Text>
        )}

        {quranError !== '' && (
          <Text style={paragraph}>{quranError}</Text>
        )}

        {showSurahList && surahs.map((surah) => (
          <Pressable
            key={surah.number}
            onPress={() => {
  setSelectedSurah(surah.number);
  setShowSurahList(false);
}}
            style={{
              backgroundColor: selectedSurah === surah.number ? '#D9C18A' : '#24483B',
              padding: 12,
              borderRadius: 10,
              marginTop: 8
            }}
          >
            <Text style={{
              color: selectedSurah === surah.number ? '#102E27' : '#FFF4DB',
              textAlign: 'center',
              fontSize: 17
            }}>
              {surah.number}. {surah.name}
            </Text>
          </Pressable>
        ))}
      </View>

      
      
  

        {verses.length === 3 && (
        <View style={card}>
          <Pressable
            onPress={() => setShowSurahList(true)}
            style={{
              backgroundColor: '#D9C18A',
              padding: 12,
              borderRadius: 12,
              marginTop: 15
            }}
          >
            <Text style={{color: '#102E27', textAlign: 'center'}}>
              ↩ الرجوع إلى لائحة السور
            </Text>
          </Pressable>

          <Text style={heading}>{verses[0].name}</Text>

          {verses[0].ayahs.map((ayah, index) => (
            <View key={ayah.number} style={{marginTop: 15}}>
              <Text style={paragraph}>
                {ayah.text} ۞ {ayah.numberInSurah}
              </Text>
              
              {lang === 'en' && (
                <Text style={paragraph}>{verses[2].ayahs[index]?.text}</Text>
              )}
            </View>
          ))}
        </View>
      )}

              {lang === 'fr' && (
                <Text style={paragraph}>{verses[1].ayahs[index]?.text}</Text>
              )}

              
                

      {/* باقي الأقسام */}
      {[t.adhkarSection, t.duaSection].map((item, i) => (
        <View key={i} style={{backgroundColor: '#24483B', padding: 18, borderRadius: 15, marginTop: 15}}>
          <Text style={{color: '#FFF4DB', fontSize: 19, textAlign: 'center'}}>
            {item}
          </Text>
        </View>
      ))}
        

      {/* الأذكار */}
      <View style={card}>
        <Text style={heading}>{t.adhkarTitle}</Text>
        {t.adhkar.map((item, i) => (
          <Text key={i} style={paragraph}>{item}</Text>
        ))}
      </View>
      {/* أذكار الصباح */}
      <View style={card}>
        <Text style={heading}>🌅 أذكار الصباح</Text>
        {[
          {text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ', count: 'مرة واحدة'},
          {text: 'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', count: '3 مرات - سورة الإخلاص'},
{text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', count: '3 مرات - سورة الفلق'},
{text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ', count: '3 مرات - سورة الناس'},
          {text: 'أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.', count: 'مرة واحدة'},
          {text: 'اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.', count: 'مرة واحدة'},
          {text: 'رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.', count: '3 مرات'},
          {text: 'سبحان الله وبحمده.', count: '100 مرة'}
        ].map((item, i) => (
          <View key={i} style={{marginTop: 15}}>
            <Text style={paragraph}>{item.text}</Text>
            <Text style={{color: '#D9C18A', textAlign: 'center', marginTop: 5}}>
              {item.count}
            </Text>
          </View>
        ))}
      </View>

      {/* أذكار المساء */}
      <View style={card}>
        <Text style={heading}>🌙 أذكار المساء</Text>
        {[
          {text: 'آية الكرسي', count: 'مرة واحدة'},
          {text: 'سورة الإخلاص، وسورة الفلق، وسورة الناس', count: '3 مرات لكل سورة'},
          {text: 'أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.', count: 'مرة واحدة'},
          {text: 'اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.', count: 'مرة واحدة'},
          {text: 'رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.', count: '3 مرات'},
          {text: 'سبحان الله وبحمده.', count: '100 مرة'}
        ].map((item, i) => (
          <View key={i} style={{marginTop: 15}}>
            <Text style={paragraph}>{item.text}</Text>
            <Text style={{color: '#D9C18A', textAlign: 'center', marginTop: 5}}>
              {item.count}
            </Text>
          </View>
        ))}
      </View>
      {/* أدعية الوالد */}
      <View style={card}>
        <Text style={heading}>🤲 {t.duaSection} - {t.father}</Text>
        {t.fatherDuas.map((item, i) => (
          <Text key={i} style={paragraph}>{item}</Text>
        ))}
      </View>

      {/* التسبيح */}
      <View style={{...card, alignItems: 'center'}}>
        <Text style={{color: '#FFF4DB', fontSize: 20}}>
          📿 {t.tasbih}
        </Text>

        <Text style={{color: '#E8CC8D', fontSize: 45, margin: 15}}>
          {count}
        </Text>

        <Pressable
          onPress={() => setCount(count + 1)}
          style={{backgroundColor: '#D9C18A', padding: 15, borderRadius: 30}}
        >
          <Text style={{color: '#102E27', fontSize: 20}}>
            {t.count}
          </Text>
        </Pressable>

        <Pressable onPress={() => setCount(0)}>
          <Text style={{color: '#FFF4DB', marginTop: 15}}>
            {t.reset}
          </Text>
        </Pressable>
      </View>
<View style={{...card, marginTop: 15, alignItems: 'center'}}>
  <Text style={{color: '#D9C18A', fontSize: 18}}>
    تذكيرات التسبيح اليومية
  </Text>

  <Pressable
    onPress={() => setNotificationsEnabled(!notificationsEnabled)}
    style={{backgroundColor: '#D9C18A', padding: 12, borderRadius: 20, marginTop: 12}}
  >
    <Text style={{color: '#102E27', fontWeight: 'bold'}}>
      {notificationsEnabled ? 'إيقاف التذكيرات' : 'تشغيل التذكيرات'}
    </Text>
  </Pressable>

  <Text style={{color: '#FFF4DB', marginTop: 10}}>
    {notificationsEnabled ? 'التذكيرات مفعّلة' : 'التذكيرات متوقفة'}
  </Text>

  <Text style={{color: '#FFF4DB', marginTop: 8}}>
    08:00 صباحاً • 13:00 ظهراً • 20:00 مساءً
  </Text>
</View>
      <Text style={{color: '#D9C18A', textAlign: 'center', marginTop: 30, lineHeight: 28}}>
        {t.footer}
      </Text>
    </ScrollView>
  );
}
