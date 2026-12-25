// All wording, as [English, Hindi, Marathi]. Edit or add a language here.
export const LANGS = ['en', 'hi', 'mr'];
const T = s => s.split('|');
const rows = s => s.trim().split('\n').map(r => r.trim().split('|'));

export const PLANET = rows(`Sun|सूर्य|सूर्य
Moon|चंद्र|चंद्र
Mars|मंगल|मंगळ
Mercury|बुध|बुध
Jupiter|गुरु|गुरू
Venus|शुक्र|शुक्र
Saturn|शनि|शनी
Rahu|राहु|राहू
Ketu|केतु|केतू`);
export const SIGN = rows(`Aries|मेष|मेष
Taurus|वृषभ|वृषभ
Gemini|मिथुन|मिथुन
Cancer|कर्क|कर्क
Leo|सिंह|सिंह
Virgo|कन्या|कन्या
Libra|तुला|तूळ
Scorpio|वृश्चिक|वृश्चिक
Sagittarius|धनु|धनू
Capricorn|मकर|मकर
Aquarius|कुंभ|कुंभ
Pisces|मीन|मीन`);
export const NAKSHATRA = rows(`Ashwini|अश्विनी|अश्विनी
Bharani|भरणी|भरणी
Krittika|कृत्तिका|कृत्तिका
Rohini|रोहिणी|रोहिणी
Mrigashira|मृगशिरा|मृगशीर्ष
Ardra|आर्द्रा|आर्द्रा
Punarvasu|पुनर्वसु|पुनर्वसू
Pushya|पुष्य|पुष्य
Ashlesha|आश्लेषा|आश्लेषा
Magha|मघा|मघा
Purva Phalguni|पूर्वा फाल्गुनी|पूर्वा फाल्गुनी
Uttara Phalguni|उत्तरा फाल्गुनी|उत्तरा फाल्गुनी
Hasta|हस्त|हस्त
Chitra|चित्रा|चित्रा
Swati|स्वाति|स्वाती
Vishakha|विशाखा|विशाखा
Anuradha|अनुराधा|अनुराधा
Jyeshtha|ज्येष्ठा|ज्येष्ठा
Mula|मूल|मूळ
Purva Ashadha|पूर्वाषाढ़ा|पूर्वाषाढा
Uttara Ashadha|उत्तराषाढ़ा|उत्तराषाढा
Shravana|श्रवण|श्रवण
Dhanishta|धनिष्ठा|धनिष्ठा
Shatabhisha|शतभिषा|शततारका
Purva Bhadrapada|पूर्वा भाद्रपद|पूर्वा भाद्रपदा
Uttara Bhadrapada|उत्तरा भाद्रपद|उत्तरा भाद्रपदा
Revati|रेवती|रेवती`);
export const NAK_TEXT = rows(`quick to start, a natural helper|जल्दी शुरुआत करने वाले, स्वभाव से मददगार|लवकर सुरुवात करणारे, स्वभावाने मदतशील
able to carry heavy duties without complaint|बिना शिकायत बड़ी ज़िम्मेदारी उठाने वाले|तक्रार न करता मोठी जबाबदारी पेलणारे
sharp, honest, and hard to fool|तेज़, ईमानदार, जिन्हें धोखा देना कठिन है|तल्लख, प्रामाणिक, फसवणे कठीण
charming, artistic, fond of comfort|आकर्षक, कलाप्रिय, सुख पसंद करने वाले|आकर्षक, कलाप्रिय, सुखाची आवड असणारे
curious, always searching for the next thing|जिज्ञासु, हमेशा कुछ नया खोजने वाले|जिज्ञासू, सतत काहीतरी नवे शोधणारे
intense, with a mind that breaks things open to understand them|गहरी भावना वाले, हर बात की जड़ तक जाने वाले|तीव्र भावनांचे, प्रत्येक गोष्टीच्या मुळाशी जाणारे
hopeful, able to recover and begin again|आशावादी, गिरकर फिर उठने वाले|आशावादी, पुन्हा उभे राहणारे
caring, steady, trusted by family|स्नेही, स्थिर, परिवार का भरोसा|प्रेमळ, स्थिर, कुटुंबाचा विश्वास असणारे
observant, private, very perceptive|सूक्ष्म नज़र वाले, अपनी बात मन में रखने वाले|सूक्ष्म निरीक्षण करणारे, मनातले मनात ठेवणारे
proud of your roots, made for respect and authority|अपनी जड़ों पर गर्व करने वाले, सम्मान पाने वाले|आपल्या मुळांचा अभिमान असणारे, मान मिळवणारे
warm, social, creative in good company|मिलनसार, रचनात्मक, महफ़िल की जान|मनमिळाऊ, सर्जनशील, मैफल रंगवणारे
dependable, the person others make agreements with|भरोसेमंद, वचन निभाने वाले|भरवशाचे, शब्द पाळणारे
skilled with your hands and quick with words|हाथ के हुनर और बातों में निपुण|हातात कला आणि बोलण्यात चतुराई असणारे
a maker with an eye for beauty and design|सुंदरता और डिज़ाइन की परख रखने वाले निर्माता|सौंदर्य आणि रचनेची जाण असणारे निर्माते
independent, flexible, good at trade|स्वतंत्र, लचीले, व्यापार में कुशल|स्वतंत्र, लवचीक, व्यापारात कुशल
goal-driven, and restless until you arrive|लक्ष्य पाने तक चैन से न बैठने वाले|ध्येय गाठेपर्यंत स्वस्थ न बसणारे
loyal, disciplined, a maker of lasting friendships|वफ़ादार, अनुशासित, लंबी मित्रता निभाने वाले|निष्ठावान, शिस्तप्रिय, दीर्घ मैत्री जपणारे
protective, and senior in spirit even when young|रक्षा करने वाले, कम उम्र में भी बड़ों जैसे|संरक्षक, लहान वयातही मोठ्यांसारखे
a seeker of root causes, not afraid to start over|मूल कारण खोजने वाले, नई शुरुआत से न डरने वाले|मूळ कारण शोधणारे, नव्याने सुरुवात करायला न घाबरणारे
persuasive, confident, hard to defeat|प्रभावशाली, आत्मविश्वासी, हार न मानने वाले|प्रभावी, आत्मविश्वासू, हार न मानणारे
principled, patient, winning in the long run|सिद्धांतवादी, धैर्यवान, अंत में जीतने वाले|तत्त्वनिष्ठ, संयमी, शेवटी जिंकणारे
a good listener who learns and passes it on|अच्छे श्रोता, सीखकर सिखाने वाले|उत्तम श्रोते, शिकून शिकवणारे
rhythmic, bold, generous with success|लय और साहस वाले, सफलता बाँटने वाले|लय आणि धाडस असणारे, यश वाटून घेणारे
independent, analytical, drawn to healing and research|स्वतंत्र, विश्लेषक, शोध और उपचार में रुचि|स्वतंत्र, विश्लेषक, संशोधन आणि उपचारात रस
idealistic, passionate about a cause|आदर्शवादी, किसी उद्देश्य के लिए समर्पित|आदर्शवादी, एखाद्या ध्येयासाठी झपाटलेले
calm, deep, wise under pressure|शांत, गहरे, दबाव में भी समझदार|शांत, खोल, दडपणातही समंजस
gentle, imaginative, protective of the weak|कोमल, कल्पनाशील, कमज़ोर का साथ देने वाले|मृदू, कल्पक, दुर्बलांची साथ देणारे`);

export const LAGNA_TEXT = rows(`You meet life head-on. You decide quickly, dislike waiting, and do your best work when you lead. Patience is the skill that multiplies your results.|आप जीवन का सामना सीधे करते हैं। निर्णय जल्दी लेते हैं, इंतज़ार पसंद नहीं, और नेतृत्व में सबसे अच्छा काम करते हैं। धैर्य आपके परिणाम कई गुना बढ़ाता है।|तुम्ही आयुष्याला थेट सामोरे जाता. निर्णय पटकन घेता, वाट पाहणे आवडत नाही, आणि नेतृत्व करताना उत्तम काम करता. संयम तुमचे यश अनेक पटींनी वाढवतो.
You build slowly and build to last. Comfort, good food, art and financial security matter to you. Once you decide, few can move you.|आप धीरे बनाते हैं पर टिकाऊ बनाते हैं। सुख, अच्छा भोजन, कला और आर्थिक सुरक्षा आपके लिए महत्वपूर्ण हैं। एक बार ठान लें तो कोई हिला नहीं सकता।|तुम्ही हळू पण टिकाऊ उभारता. सुखसोयी, चांगले जेवण, कला आणि आर्थिक सुरक्षितता तुम्हाला महत्त्वाची वाटते. एकदा ठरवले की कोणी हलवू शकत नाही.
You live through ideas and conversation. You learn fast and can do two things at once. Finishing one before starting the next is your real test.|आप विचारों और बातचीत में जीते हैं। जल्दी सीखते हैं और एक साथ दो काम कर लेते हैं। एक पूरा करके दूसरा शुरू करना आपकी असली परीक्षा है।|तुम्ही विचार आणि संवादातून जगता. पटकन शिकता आणि एकाच वेळी दोन कामे करता. एक पूर्ण करून दुसरे सुरू करणे ही तुमची खरी कसोटी.
You lead with feeling and memory. Home and mother-figures shape you deeply, and you protect your people. Your moods need rest, not argument.|आप भावना और स्मृति से चलते हैं। घर और माँ का आप पर गहरा प्रभाव है, और आप अपनों की रक्षा करते हैं। आपके मन को बहस नहीं, विश्राम चाहिए।|तुम्ही भावना आणि आठवणींनी चालता. घर आणि आईचा तुमच्यावर खोल प्रभाव असतो, आणि तुम्ही आपल्या माणसांना जपता. तुमच्या मनाला वाद नाही, विश्रांती हवी.
You carry natural presence. You are generous, want to be seen for real work, and take insult seriously. You shine most when you lift others too.|आपमें स्वाभाविक तेज है। आप उदार हैं, अपने काम की पहचान चाहते हैं और अपमान नहीं भूलते। दूसरों को साथ उठाने पर आप सबसे अधिक चमकते हैं।|तुमच्यात नैसर्गिक तेज आहे. तुम्ही उदार आहात, कामाची दखल घेतली जावी असे वाटते आणि अपमान विसरत नाही. इतरांना सोबत नेता तेव्हा तुम्ही सर्वाधिक चमकता.
You notice what others miss. Detail, service and improvement come naturally. Be as kind to yourself as you are careful with your work.|दूसरे जो नहीं देखते, वह आप देख लेते हैं। बारीकी, सेवा और सुधार आपका स्वभाव है। काम जितनी सावधानी रखते हैं, उतनी दया ख़ुद पर भी रखें।|इतरांच्या नजरेतून सुटते ते तुम्हाला दिसते. बारकावा, सेवा आणि सुधारणा हा तुमचा स्वभाव. कामात जितके काटेकोर, तितकेच स्वतःशी प्रेमळ राहा.
You look for balance and fairness. You work best in partnership and have good taste. Decide sooner, because pleasing everyone delays you.|आप संतुलन और न्याय खोजते हैं। साझेदारी में बेहतर काम करते हैं और आपकी पसंद अच्छी है। निर्णय जल्दी लें, सबको ख़ुश करने में देर होती है।|तुम्ही समतोल आणि न्याय शोधता. भागीदारीत उत्तम काम करता आणि तुमची आवड चांगली असते. निर्णय लवकर घ्या, सगळ्यांना खूश करण्यात उशीर होतो.
You feel everything strongly and show little of it. You have great willpower and return stronger after setbacks. Trust grows slowly, then lasts.|आप सब कुछ गहराई से महसूस करते हैं पर दिखाते कम हैं। इच्छाशक्ति प्रबल है और झटकों के बाद और मज़बूत लौटते हैं। भरोसा धीरे बनता है, फिर टिकता है।|तुम्हाला सगळे तीव्रतेने जाणवते पण दाखवत नाही. इच्छाशक्ती प्रबळ आहे आणि धक्क्यानंतर अधिक मजबूत होऊन परतता. विश्वास हळू बसतो, मग टिकतो.
You need meaning and room to move. Learning, travel and honest talk keep you alive. Promise a little less and you will deliver everything.|आपको अर्थ और खुला आकाश चाहिए। ज्ञान, यात्रा और सच्ची बात आपको जीवंत रखते हैं। वादे थोड़े कम करें, तो सब पूरे होंगे।|तुम्हाला अर्थ आणि मोकळे आकाश हवे. ज्ञान, प्रवास आणि स्पष्ट बोलणे तुम्हाला जिवंत ठेवते. आश्वासने थोडी कमी द्या, म्हणजे सगळी पूर्ण होतील.
You are patient and practical, and you respect time. Success tends to come later than for others, but it stays. Remember to enjoy the climb.|आप धैर्यवान और व्यावहारिक हैं, समय का सम्मान करते हैं। सफलता दूसरों से देर से आती है पर टिकती है। चढ़ाई का आनंद भी लें।|तुम्ही संयमी आणि व्यवहारी आहात, वेळेचा आदर करता. यश इतरांपेक्षा उशिरा येते पण टिकते. चढणीचा आनंदही घ्या.
You think for the group and slightly ahead of it. Friends, systems and new ideas matter to you. Let people close; distance is a habit, not a need.|आप समाज के लिए और समय से थोड़ा आगे सोचते हैं। मित्र, व्यवस्था और नए विचार आपके लिए मायने रखते हैं। लोगों को पास आने दें।|तुम्ही समाजासाठी आणि काळाच्या थोडे पुढे विचार करता. मित्र, व्यवस्था आणि नवे विचार तुम्हाला महत्त्वाचे. लोकांना जवळ येऊ द्या.
You sense what others feel. Imagination, faith and compassion guide you. Clear limits and a fixed routine turn your dreams into work.|दूसरों की भावना आप भाँप लेते हैं। कल्पना, आस्था और करुणा आपको राह दिखाती है। स्पष्ट सीमाएँ और नियमित दिनचर्या सपनों को काम में बदलती है।|इतरांच्या भावना तुम्हाला आपसूक कळतात. कल्पना, श्रद्धा आणि करुणा तुम्हाला वाट दाखवतात. स्पष्ट मर्यादा आणि नियमित दिनक्रम स्वप्नांना कामात बदलतो.`);
export const MOON_TEXT = rows(`Your mind reacts fast and cools fast.|आपका मन जल्दी उत्तेजित और जल्दी शांत होता है।|तुमचे मन लवकर तापते आणि लवकर शांत होते.
Your mind is steady and wants security.|आपका मन स्थिर है और सुरक्षा चाहता है।|तुमचे मन स्थिर आहे आणि त्याला सुरक्षितता हवी असते.
Your mind is busy and settles by talking things out.|आपका मन चंचल है और बात करने से हल्का होता है।|तुमचे मन चंचल आहे आणि बोलल्याने हलके होते.
Your mind is tender and deeply tied to family.|आपका मन कोमल है और परिवार से गहराई से जुड़ा है।|तुमचे मन कोमल आहे आणि कुटुंबाशी घट्ट जोडलेले आहे.
Your mind is warm, proud and big-hearted.|आपका मन स्नेही, स्वाभिमानी और विशाल है।|तुमचे मन प्रेमळ, स्वाभिमानी आणि मोठे आहे.
Your mind analyses before it feels.|आपका मन महसूस करने से पहले विश्लेषण करता है।|तुमचे मन आधी विश्लेषण करते, मग अनुभवते.
Your mind seeks harmony and good company.|आपका मन सामंजस्य और अच्छी संगति चाहता है।|तुमच्या मनाला सुसंवाद आणि चांगली संगत हवी असते.
Your mind is intense and does not forget easily.|आपका मन गहरा है और आसानी से नहीं भूलता।|तुमचे मन तीव्र आहे आणि सहज विसरत नाही.
Your mind is hopeful and dislikes being tied down.|आपका मन आशावादी है और बंधन पसंद नहीं करता।|तुमचे मन आशावादी आहे आणि त्याला बंधन आवडत नाही.
Your mind is serious and finds peace in duty.|आपका मन गंभीर है और कर्तव्य में शांति पाता है।|तुमचे मन गंभीर आहे आणि कर्तव्यात शांती शोधते.
Your mind is independent and thinks from a distance.|आपका मन स्वतंत्र है और थोड़ी दूरी से सोचता है।|तुमचे मन स्वतंत्र आहे आणि थोड्या अंतरावरून विचार करते.
Your mind is soft, dreamy and drawn to the spiritual.|आपका मन कोमल, स्वप्निल और आध्यात्मिक है।|तुमचे मन मृदू, स्वप्नाळू आणि अध्यात्माकडे ओढलेले आहे.`);

export const HOUSE = rows(`self, health and confidence|स्वयं, स्वास्थ्य और आत्मविश्वास|स्वतः, आरोग्य आणि आत्मविश्वास
savings, speech and family|धन-संचय, वाणी और परिवार|बचत, वाणी आणि कुटुंब
courage, skills, siblings and media|साहस, हुनर, भाई-बहन और मीडिया|धाडस, कौशल्य, भावंडे आणि माध्यमे
home, mother, property and peace|घर, माँ, संपत्ति और शांति|घर, आई, मालमत्ता आणि मनःशांती
children, study and creativity|संतान, विद्या और रचनात्मकता|संतती, विद्या आणि सर्जनशीलता
competition, service, loans and daily work|प्रतियोगिता, सेवा, ऋण और दैनिक काम|स्पर्धा, सेवा, कर्ज आणि दैनंदिन काम
marriage, partners and clients|विवाह, साझेदार और ग्राहक|विवाह, भागीदार आणि ग्राहक
sudden change, research and shared money|अचानक बदलाव, शोध और साझा धन|अचानक बदल, संशोधन आणि सामायिक पैसा
luck, father, teachers and long journeys|भाग्य, पिता, गुरु और लंबी यात्राएँ|भाग्य, वडील, गुरुजन आणि लांबचे प्रवास
career, status and public work|करियर, प्रतिष्ठा और सार्वजनिक कार्य|करिअर, प्रतिष्ठा आणि सार्वजनिक काम
income, gains and friends|आय, लाभ और मित्र|उत्पन्न, लाभ आणि मित्र
expenses, foreign places, rest and spirituality|ख़र्च, विदेश, विश्राम और अध्यात्म|खर्च, परदेश, विश्रांती आणि अध्यात्म`);
export const ORD = [
  '1st,2nd,3rd,4th,5th,6th,7th,8th,9th,10th,11th,12th'.split(','),
  'पहले,दूसरे,तीसरे,चौथे,पाँचवें,छठे,सातवें,आठवें,नौवें,दसवें,ग्यारहवें,बारहवें'.split(','),
  'पहिल्या,दुसऱ्या,तिसऱ्या,चौथ्या,पाचव्या,सहाव्या,सातव्या,आठव्या,नवव्या,दहाव्या,अकराव्या,बाराव्या'.split(','),
];
export const PLANET_TEXT = rows(`identity, authority, father and vitality|पहचान, अधिकार, पिता और ऊर्जा|ओळख, अधिकार, वडील आणि ऊर्जा
mind, mother, comfort and public feeling|मन, माँ, सुख और जनभावना|मन, आई, सुख आणि जनभावना
drive, courage, land and technical skill|उत्साह, साहस, भूमि और तकनीकी कौशल|जोश, धाडस, जमीन आणि तांत्रिक कौशल्य
intellect, speech, trade and writing|बुद्धि, वाणी, व्यापार और लेखन|बुद्धी, वाणी, व्यापार आणि लेखन
wisdom, growth, teachers and children|ज्ञान, विस्तार, गुरु और संतान|ज्ञान, वाढ, गुरुजन आणि संतती
love, art, comfort and partnership|प्रेम, कला, सुख और साझेदारी|प्रेम, कला, सुखसोयी आणि भागीदारी
discipline, time, labour and endurance|अनुशासन, समय, परिश्रम और सहनशक्ति|शिस्त, काळ, कष्ट आणि सहनशक्ती
ambition, technology, foreign and unusual paths|महत्वाकांक्षा, तकनीक, विदेश और अनोखे रास्ते|महत्त्वाकांक्षा, तंत्रज्ञान, परदेश आणि वेगळ्या वाटा
detachment, insight, research and spirituality|वैराग्य, अंतर्दृष्टि, शोध और अध्यात्म|वैराग्य, अंतर्दृष्टी, संशोधन आणि अध्यात्म`);
export const CAREER = rows(`government, administration, leadership, medicine|सरकारी सेवा, प्रशासन, नेतृत्व, चिकित्सा|सरकारी सेवा, प्रशासन, नेतृत्व, वैद्यकीय क्षेत्र
hospitality, food, nursing, public-facing work|आतिथ्य, खाद्य, नर्सिंग, जनता से जुड़ा काम|आदरातिथ्य, खाद्य, परिचर्या, लोकांशी निगडित काम
engineering, construction, defence, sport, property|इंजीनियरिंग, निर्माण, रक्षा, खेल, संपत्ति|अभियांत्रिकी, बांधकाम, संरक्षण, क्रीडा, मालमत्ता
software, accounts, trade, writing, communication|सॉफ़्टवेयर, लेखा, व्यापार, लेखन, संचार|सॉफ्टवेअर, हिशेब, व्यापार, लेखन, संवाद
teaching, law, finance, consulting|शिक्षण, क़ानून, वित्त, परामर्श|अध्यापन, कायदा, वित्त, सल्लागार
design, music, film, fashion, luxury|डिज़ाइन, संगीत, फ़िल्म, फ़ैशन, विलास वस्तुएँ|डिझाइन, संगीत, चित्रपट, फॅशन, चैनीच्या वस्तू
operations, manufacturing, law, large organisations|संचालन, उत्पादन, क़ानून, बड़े संगठन|व्यवस्थापन, उत्पादन, कायदा, मोठ्या संस्था
technology, media, foreign business, new fields|तकनीक, मीडिया, विदेशी व्यापार, नए क्षेत्र|तंत्रज्ञान, माध्यमे, परदेशी व्यवसाय, नवी क्षेत्रे
research, healing, coding, spiritual work|शोध, उपचार, कोडिंग, आध्यात्मिक कार्य|संशोधन, उपचार, कोडिंग, आध्यात्मिक काम`);
export const PARTNER = rows(`proud, principled and well regarded|स्वाभिमानी, सिद्धांतवादी और सम्मानित|स्वाभिमानी, तत्त्वनिष्ठ आणि सन्मानित
caring, emotional and close to family|स्नेही, भावुक और परिवार से जुड़ा|प्रेमळ, भावनाशील आणि कुटुंबाशी जोडलेला
energetic, direct and independent|ऊर्जावान, स्पष्टवादी और स्वतंत्र|उत्साही, स्पष्टवक्ता आणि स्वतंत्र
youthful, witty and talkative|युवा मन वाला, हाज़िरजवाब और बातूनी|तरुण मनाचा, हजरजबाबी आणि बोलका
wise, generous and traditional|समझदार, उदार और परंपरा मानने वाला|समंजस, उदार आणि परंपरा जपणारा
attractive, artistic and affectionate|आकर्षक, कलाप्रिय और प्रेमपूर्ण|आकर्षक, कलाप्रिय आणि मायाळू
mature, serious and loyal|परिपक्व, गंभीर और वफ़ादार|परिपक्व, गंभीर आणि निष्ठावान
unconventional, or from a different background|लीक से हटकर, या अलग पृष्ठभूमि से|वेगळ्या वाटेचा, किंवा वेगळ्या पार्श्वभूमीचा
quiet, spiritual and private|शांत, आध्यात्मिक और अंतर्मुखी|शांत, आध्यात्मिक आणि अंतर्मुख`);

// areas of life: title + three verdicts (needs effort, steady, strong)
export const AREAS = {
  career: { h: 10, k: 6, title: T('Career and status|करियर और प्रतिष्ठा|करिअर आणि प्रतिष्ठा'), v: [
    T('Recognition comes through effort and patience. Build one deep skill, avoid quarrels with seniors, and change jobs only with the next one in hand.|पहचान परिश्रम और धैर्य से मिलती है। एक हुनर गहरा करें, वरिष्ठों से टकराव से बचें और अगला काम हाथ में होने पर ही नौकरी बदलें।|ओळख कष्ट आणि संयमाने मिळते. एक कौशल्य सखोल करा, वरिष्ठांशी वाद टाळा आणि पुढचे काम हातात असल्यावरच नोकरी बदला.'),
    T('Work grows at a steady pace. Consistency and good relations bring more than sudden jumps.|काम स्थिर गति से बढ़ता है। अचानक छलाँग से ज़्यादा निरंतरता और अच्छे संबंध फल देते हैं।|काम स्थिर गतीने वाढते. अचानक झेपेपेक्षा सातत्य आणि चांगले संबंध जास्त फळ देतात.'),
    T('This is one of the strong points of your chart. Responsibility, reputation and leadership come to you; take the larger role when it is offered.|यह आपकी कुंडली का मज़बूत पक्ष है। ज़िम्मेदारी, नाम और नेतृत्व आपके पास आते हैं; बड़ा अवसर मिले तो स्वीकार करें।|ही तुमच्या कुंडलीची भक्कम बाजू आहे. जबाबदारी, नाव आणि नेतृत्व तुमच्याकडे येते; मोठी संधी मिळाल्यास स्वीकारा.')] },
  money: { h: 2, h2: 11, k: 4, title: T('Money and gains|धन और लाभ|धन आणि लाभ'), v: [
    T('Money comes but leaks easily. Save first, spend after, and stay away from guarantees and risky schemes.|धन आता है पर आसानी से निकल जाता है। पहले बचत, फिर ख़र्च; ज़मानत और जोखिम भरी योजनाओं से दूर रहें।|पैसा येतो पण सहज निसटतो. आधी बचत, मग खर्च; जामीन आणि जोखमीच्या योजनांपासून दूर राहा.'),
    T('Income is regular and wealth builds through habit rather than luck.|आय नियमित है और संपत्ति भाग्य से नहीं, आदत से बनती है।|उत्पन्न नियमित आहे आणि संपत्ती नशिबाने नाही, सवयीने वाढते.'),
    T('The wealth houses are well supported. More than one source of income is possible, and savings hold.|धन भाव अच्छे समर्थन में हैं। आय के एक से अधिक स्रोत संभव हैं और बचत टिकती है।|धन स्थानांना चांगला आधार आहे. उत्पन्नाचे एकाहून अधिक मार्ग शक्य आहेत आणि बचत टिकते.')] },
  love: { h: 7, k: 5, adult: true, title: T('Love and marriage|प्रेम और विवाह|प्रेम आणि विवाह'), v: [
    T('Relationships ask for maturity here. Take time before committing, speak plainly, and keep ego out of small matters.|यहाँ रिश्ते परिपक्वता माँगते हैं। निर्णय से पहले समय लें, साफ़ बात करें और छोटी बातों में अहं न लाएँ।|इथे नात्यांना परिपक्वता लागते. निर्णयाआधी वेळ घ्या, स्पष्ट बोला आणि छोट्या गोष्टींत अहंकार आणू नका.'),
    T('Partnership is stable when both sides share duties. Affection grows with time.|दोनों ज़िम्मेदारी बाँटें तो साथ स्थिर रहता है। स्नेह समय के साथ बढ़ता है।|दोघांनी जबाबदारी वाटून घेतली तर साथ स्थिर राहते. प्रेम काळासोबत वाढते.'),
    T('The house of partnership is strong. A supportive partner is indicated, and life improves through the relationship.|साझेदारी का भाव मज़बूत है। सहयोगी जीवनसाथी के संकेत हैं और रिश्ते से जीवन बेहतर होता है।|भागीदारीचे स्थान भक्कम आहे. साथ देणाऱ्या जोडीदाराचे संकेत आहेत आणि नात्यामुळे आयुष्य सुधारते.')] },
  home: { h: 4, k: 1, title: T('Home and property|घर और संपत्ति|घर आणि मालमत्ता'), v: [
    T('Peace at home needs attention. Moves or repairs may take longer than planned; check papers twice before buying property.|घर की शांति पर ध्यान देना होगा। स्थान बदलने या मरम्मत में देर हो सकती है; संपत्ति के काग़ज़ दो बार जाँचें।|घरातील शांततेकडे लक्ष द्यावे लागेल. स्थलांतर किंवा दुरुस्तीला उशीर होऊ शकतो; मालमत्तेची कागदपत्रे दोनदा तपासा.'),
    T('Home life is balanced, and property comes step by step.|घरेलू जीवन संतुलित है और संपत्ति क़दम-दर-क़दम बनती है।|घरगुती जीवन संतुलित आहे आणि मालमत्ता टप्प्याटप्प्याने होते.'),
    T('Comfort, vehicles and property are well supported, and family stands behind you.|सुख, वाहन और संपत्ति के अच्छे योग हैं और परिवार आपके साथ खड़ा है।|सुखसोयी, वाहन आणि मालमत्तेचे चांगले योग आहेत आणि कुटुंब पाठीशी आहे.')] },
  study: { h: 5, k: 4, title: T('Study, creativity and children|विद्या, रचनात्मकता और संतान|विद्या, सर्जनशीलता आणि संतती'), v: [
    T('Focus is the challenge. Short daily practice beats long irregular effort, and good teachers make a large difference.|एकाग्रता चुनौती है। लंबे अनियमित प्रयास से रोज़ का छोटा अभ्यास बेहतर है, और अच्छे गुरु बड़ा अंतर लाते हैं।|एकाग्रता हे आव्हान आहे. लांबलचक अनियमित प्रयत्नांपेक्षा रोजचा छोटा सराव बरा, आणि चांगले गुरू मोठा फरक घडवतात.'),
    T('Learning gives dependable results, and creative work improves with regular practice.|विद्या भरोसेमंद फल देती है और रचनात्मक काम अभ्यास से निखरता है।|विद्या भरवशाचे फळ देते आणि सर्जनशील काम सरावाने खुलते.'),
    T('Intelligence and creativity are clear gifts. Teaching, writing, art or competitive study can carry you far.|बुद्धि और रचनात्मकता स्पष्ट वरदान हैं। शिक्षण, लेखन, कला या प्रतियोगी अध्ययन आपको दूर तक ले जा सकते हैं।|बुद्धी आणि सर्जनशीलता ही स्पष्ट देणगी आहे. अध्यापन, लेखन, कला किंवा स्पर्धात्मक अभ्यास तुम्हाला दूर नेऊ शकतो.')] },
  luck: { h: 9, k: 4, title: T('Fortune and guidance|भाग्य और मार्गदर्शन|भाग्य आणि मार्गदर्शन'), v: [
    T('You make your own luck. Results follow effort, so respect elders and do not wait for rescue.|आप अपना भाग्य स्वयं बनाते हैं। फल प्रयास के पीछे आता है; बड़ों का सम्मान करें और सहारे की प्रतीक्षा न करें।|तुम्ही स्वतःचे भाग्य घडवता. फळ प्रयत्नांमागे येते; मोठ्यांचा मान ठेवा आणि मदतीची वाट पाहत बसू नका.'),
    T('Help arrives when you ask for it. Travel and study open doors.|माँगने पर सहायता मिलती है। यात्रा और अध्ययन रास्ते खोलते हैं।|मागितल्यावर मदत मिळते. प्रवास आणि अभ्यास दारे उघडतात.'),
    T('Fortune supports you at key moments. Mentors, higher learning and long journeys are favourable.|महत्वपूर्ण क्षणों में भाग्य साथ देता है। गुरु, उच्च शिक्षा और लंबी यात्राएँ शुभ हैं।|महत्त्वाच्या क्षणी भाग्य साथ देते. गुरू, उच्च शिक्षण आणि लांबचे प्रवास शुभ आहेत.')] },
};
export const LEVEL = [T('Needs effort|प्रयास चाहिए|प्रयत्न हवेत'), T('Steady|स्थिर|स्थिर'), T('Strong|मज़बूत|भक्कम')];
export const TONE = [T('Go carefully|सावधानी रखें|सावध राहा'), T('Mixed, steady|मिला-जुला|संमिश्र'), T('Favourable|अनुकूल|अनुकूल')];

export const DASHA_TEXT = rows(`Visibility, responsibility and dealings with authority. Step forward, and guard against pride.|पहचान, ज़िम्मेदारी और अधिकारियों से काम। आगे आएँ और अहंकार से बचें।|ओळख, जबाबदारी आणि अधिकाऱ्यांशी संबंध. पुढे या आणि अहंकार टाळा.
Emotions, home and public dealings lead. Good for care, travel and new bonds; rest your mind.|भावनाएँ, घर और लोगों से व्यवहार प्रमुख। देखभाल, यात्रा और नए रिश्तों के लिए अच्छा; मन को विश्राम दें।|भावना, घर आणि लोकांशी व्यवहार प्रमुख. काळजी, प्रवास आणि नव्या नात्यांसाठी चांगला; मनाला विश्रांती द्या.
Energy and speed rise. Good for property, technical work and bold action; avoid anger and haste.|ऊर्जा और गति बढ़ती है। संपत्ति, तकनीकी काम और साहसिक क़दम के लिए अच्छा; क्रोध और जल्दबाज़ी से बचें।|ऊर्जा आणि वेग वाढतो. मालमत्ता, तांत्रिक काम आणि धाडसी पावलांसाठी चांगला; राग आणि घाई टाळा.
Business, study, writing and contacts multiply. Read before you sign.|व्यापार, पढ़ाई, लेखन और संपर्क बढ़ते हैं। हस्ताक्षर से पहले पढ़ें।|व्यापार, अभ्यास, लेखन आणि संपर्क वाढतात. सही करण्याआधी वाचा.
Growth through knowledge, teachers and family. Good for learning, children and sound investment of time.|ज्ञान, गुरु और परिवार से उन्नति। अध्ययन, संतान और समय के सही उपयोग के लिए अच्छा।|ज्ञान, गुरुजन आणि कुटुंबातून प्रगती. अभ्यास, संतती आणि वेळेच्या योग्य वापरासाठी चांगला.
Comfort, relationships, art and earnings through taste. Enjoy, and keep spending in check.|सुख, रिश्ते, कला और सुरुचि से कमाई। आनंद लें, ख़र्च पर नियंत्रण रखें।|सुखसोयी, नाती, कला आणि रसिकतेतून कमाई. आनंद घ्या, खर्चावर लक्ष ठेवा.
Hard work, structure and slow, lasting results. Keep your word, and do not cut corners.|कड़ी मेहनत, व्यवस्था और धीमे पर टिकाऊ परिणाम। वचन निभाएँ, शॉर्टकट से बचें।|कष्ट, शिस्त आणि हळू पण टिकाऊ फळ. शब्द पाळा, पळवाट शोधू नका.
Ambition, technology, foreign links and sudden openings. Verify offers that look too good.|महत्वाकांक्षा, तकनीक, विदेशी संपर्क और अचानक अवसर। बहुत अच्छे दिखने वाले प्रस्ताव जाँच लें।|महत्त्वाकांक्षा, तंत्रज्ञान, परदेशी संपर्क आणि अचानक संधी. फारच चांगले वाटणारे प्रस्ताव तपासा.
Letting go, research and inner work. Simplify, finish old matters and avoid forcing results.|छोड़ना, शोध और आत्मचिंतन। जीवन सरल करें, पुराने काम निपटाएँ और फल के लिए ज़ोर न लगाएँ।|सोडून देणे, संशोधन आणि आत्मचिंतन. आयुष्य सोपे करा, जुनी कामे संपवा आणि फळासाठी जोर लावू नका.`);

export const YOGA = {
  gajakesari: T('Gajakesari yoga|गजकेसरी योग|गजकेसरी योग|Respect, good judgement and helpful people.|सम्मान, अच्छी समझ और सहायक लोग।|मान, चांगली जाण आणि मदत करणारी माणसे.'),
  budhaditya: T('Budhaditya yoga|बुधादित्य योग|बुधादित्य योग|A sharp mind, useful in study, trade and speech.|तीक्ष्ण बुद्धि, पढ़ाई, व्यापार और वाणी में लाभ।|तीक्ष्ण बुद्धी, अभ्यास, व्यापार आणि वाणीत लाभ.'),
  chandraMangal: T('Chandra-Mangal yoga|चंद्र-मंगल योग|चंद्र-मंगळ योग|Earning drive and quick initiative.|कमाने का उत्साह और तुरंत पहल।|कमाईची जिद्द आणि तत्पर पुढाकार.'),
  neechaBhanga: T('Neecha bhanga|नीच भंग|नीचभंग|An early weakness turns into strength with time.|शुरुआती कमज़ोरी समय के साथ ताक़त बनती है।|सुरुवातीची कमजोरी काळानुसार ताकद बनते.'),
  ruchaka: T('Ruchaka yoga|रुचक योग|रुचक योग|Courage, command and physical drive.|साहस, नेतृत्व और शारीरिक ऊर्जा।|धाडस, नेतृत्व आणि शारीरिक ऊर्जा.'),
  bhadra: T('Bhadra yoga|भद्र योग|भद्र योग|Skill in speech, business and learning.|वाणी, व्यापार और विद्या में कौशल।|वाणी, व्यापार आणि विद्येत कौशल्य.'),
  hamsa: T('Hamsa yoga|हंस योग|हंस योग|Wisdom, ethics and people’s trust.|ज्ञान, नैतिकता और लोगों का विश्वास।|ज्ञान, नीतिमत्ता आणि लोकांचा विश्वास.'),
  malavya: T('Malavya yoga|मालव्य योग|मालव्य योग|Art, charm and comfortable living.|कला, आकर्षण और सुखी जीवन।|कला, आकर्षण आणि सुखी जीवन.'),
  shasha: T('Shasha yoga|शश योग|शश योग|Authority earned through discipline.|अनुशासन से अर्जित अधिकार।|शिस्तीतून मिळवलेला अधिकार.'),
  yogakaraka: T('Yogakaraka planet|योगकारक ग्रह|योगकारक ग्रह|One planet rules both action and fortune; its periods bring progress.|एक ही ग्रह कर्म और भाग्य का स्वामी है; उसकी दशा में प्रगति होती है।|एकच ग्रह कर्म आणि भाग्याचा स्वामी आहे; त्याच्या दशेत प्रगती होते.'),
  raja: T('Raja yoga|राज योग|राजयोग|Rise in position through your own effort.|अपने प्रयास से पद और प्रतिष्ठा में वृद्धि।|स्वतःच्या प्रयत्नांतून पद आणि प्रतिष्ठेत वाढ.'),
  dhana: T('Dhana yoga|धन योग|धनयोग|The houses of wealth and fortune support each other.|धन और भाग्य के भाव एक-दूसरे का साथ देते हैं।|धन आणि भाग्याची स्थाने एकमेकांना साथ देतात.'),
  viparita: T('Viparita raja yoga|विपरीत राज योग|विपरीत राजयोग|Gain that comes out of difficulty or competition.|कठिनाई या प्रतियोगिता से निकलने वाला लाभ।|अडचणीतून किंवा स्पर्धेतून मिळणारा लाभ.'),
  manglik: T('Manglik|मांगलिक|मंगळदोष|Strong energy in relationships. Tradition advises patience and matching charts before marriage.|रिश्तों में तीव्र ऊर्जा। परंपरा विवाह से पहले धैर्य और कुंडली मिलान की सलाह देती है।|नात्यांमध्ये तीव्र ऊर्जा. परंपरेनुसार विवाहापूर्वी संयम आणि कुंडली जुळवणे सुचवले जाते.'),
  kemadruma: T('Kemadruma|केमद्रुम|केमद्रुम|You may feel alone at times, so keep friends and routine close.|कभी-कभी अकेलापन लग सकता है; मित्र और दिनचर्या को पास रखें।|कधी एकटेपणा वाटू शकतो; मित्र आणि दिनक्रम जवळ ठेवा.'),
  kaalSarpa: T('Kaal Sarpa pattern|काल सर्प योग|कालसर्प योग|All planets stand on one side of Rahu and Ketu. Life moves in strong phases. This is a modern addition, not found in the oldest texts.|सभी ग्रह राहु-केतु के एक ओर हैं। जीवन तीव्र चरणों में चलता है। यह बाद की परंपरा है, प्राचीनतम ग्रंथों में नहीं।|सर्व ग्रह राहू-केतूच्या एका बाजूला आहेत. आयुष्य तीव्र टप्प्यांत चालते. ही नंतरची परंपरा आहे, प्राचीन ग्रंथांत नाही.'),
};
export const TITHI = [
  'Pratipada,Dwitiya,Tritiya,Chaturthi,Panchami,Shashthi,Saptami,Ashtami,Navami,Dashami,Ekadashi,Dwadashi,Trayodashi,Chaturdashi,Purnima,Amavasya'.split(','),
  'प्रतिपदा,द्वितीया,तृतीया,चतुर्थी,पंचमी,षष्ठी,सप्तमी,अष्टमी,नवमी,दशमी,एकादशी,द्वादशी,त्रयोदशी,चतुर्दशी,पूर्णिमा,अमावस्या'.split(','),
];
export const YOGA27 = [
  'Vishkambha,Priti,Ayushman,Saubhagya,Shobhana,Atiganda,Sukarma,Dhriti,Shula,Ganda,Vriddhi,Dhruva,Vyaghata,Harshana,Vajra,Siddhi,Vyatipata,Variyana,Parigha,Shiva,Siddha,Sadhya,Shubha,Shukla,Brahma,Indra,Vaidhriti'.split(','),
  'विष्कंभ,प्रीति,आयुष्मान,सौभाग्य,शोभन,अतिगंड,सुकर्मा,धृति,शूल,गंड,वृद्धि,ध्रुव,व्याघात,हर्षण,वज्र,सिद्धि,व्यतीपात,वरीयान,परिघ,शिव,सिद्ध,साध्य,शुभ,शुक्ल,ब्रह्म,इंद्र,वैधृति'.split(','),
];
export const KARANA = [
  'Bava,Balava,Kaulava,Taitila,Gara,Vanija,Vishti,Shakuni,Chatushpada,Naga,Kimstughna'.split(','),
  'बव,बालव,कौलव,तैतिल,गर,वणिज,विष्टि,शकुनि,चतुष्पाद,नाग,किंस्तुघ्न'.split(','),
];
export const REMEDY = rows(`Offer water to the rising Sun and keep Sunday mornings disciplined. Mantra: ॐ सूर्याय नमः|उगते सूर्य को जल अर्पित करें और रविवार की सुबह अनुशासित रखें। मंत्र: ॐ सूर्याय नमः|उगवत्या सूर्याला अर्घ्य द्या आणि रविवारची सकाळ शिस्तीत घालवा. मंत्र: ॐ सूर्याय नमः
Care for your mother or an elder, and sit quietly on Mondays. Mantra: ॐ सोमाय नमः|माँ या किसी बुज़ुर्ग की सेवा करें और सोमवार को शांत बैठें। मंत्र: ॐ सोमाय नमः|आई किंवा ज्येष्ठांची सेवा करा आणि सोमवारी शांत बसा. मंत्र: ॐ सोमाय नमः
Exercise daily and recite Hanuman Chalisa on Tuesdays. Mantra: ॐ मंगलाय नमः|रोज़ व्यायाम करें और मंगलवार को हनुमान चालीसा पढ़ें। मंत्र: ॐ मंगलाय नमः|रोज व्यायाम करा आणि मंगळवारी हनुमान चालीसा म्हणा. मंत्र: ॐ मंगलाय नमः
Help a student with books, and keep Wednesdays for writing and accounts. Mantra: ॐ बुधाय नमः|किसी विद्यार्थी को पुस्तकें दें और बुधवार लेखन व हिसाब के लिए रखें। मंत्र: ॐ बुधाय नमः|एखाद्या विद्यार्थ्याला पुस्तके द्या आणि बुधवार लेखन व हिशेबासाठी ठेवा. मंत्र: ॐ बुधाय नमः
Honour a teacher and study something worthwhile on Thursdays. Mantra: ॐ गुरवे नमः|गुरु का सम्मान करें और गुरुवार को कुछ सार्थक पढ़ें। मंत्र: ॐ गुरवे नमः|गुरूंचा सन्मान करा आणि गुरुवारी काही चांगले वाचा. मंत्र: ॐ गुरवे नमः
Keep your surroundings clean and beautiful, and be kind to your partner on Fridays. Mantra: ॐ शुक्राय नमः|आसपास स्वच्छ और सुंदर रखें, शुक्रवार को साथी के प्रति कोमल रहें। मंत्र: ॐ शुक्राय नमः|परिसर स्वच्छ आणि सुंदर ठेवा, शुक्रवारी जोडीदाराशी प्रेमाने वागा. मंत्र: ॐ शुक्राय नमः
Serve workers or the elderly on Saturdays and be on time. Mantra: ॐ शनैश्चराय नमः|शनिवार को श्रमिकों या बुज़ुर्गों की सेवा करें और समय के पक्के रहें। मंत्र: ॐ शनैश्चराय नमः|शनिवारी कष्टकरी किंवा ज्येष्ठांची सेवा करा आणि वेळ पाळा. मंत्र: ॐ शनैश्चराय नमः
Cut screen time and avoid shortcuts, and feed birds or strays. Mantra: ॐ राहवे नमः|स्क्रीन का समय घटाएँ, शॉर्टकट से बचें, पक्षियों या पशुओं को दाना दें। मंत्र: ॐ राहवे नमः|स्क्रीन कमी करा, पळवाटा टाळा, पक्षी किंवा प्राण्यांना खाऊ घाला. मंत्र: ॐ राहवे नमः
Meditate daily and give away what you do not use. Mantra: ॐ केतवे नमः|रोज़ ध्यान करें और जो काम में न आए वह दान करें। मंत्र: ॐ केतवे नमः|रोज ध्यान करा आणि न वापरलेल्या वस्तू दान करा. मंत्र: ॐ केतवे नमः`);

export const WHY = {
  exalted: T('exalted|उच्च राशि में|उच्च राशीत'), own: T('in its own sign|स्वराशि में|स्वराशीत'), debilitated: T('debilitated|नीच राशि में|नीच राशीत'),
  neechaBhanga: T('debility cancelled|नीच भंग|नीचभंग'), friendSign: T('in a friendly sign|मित्र राशि में|मित्र राशीत'), enemySign: T('in an unfriendly sign|शत्रु राशि में|शत्रू राशीत'),
  vargottama: T('vargottama|वर्गोत्तम|वर्गोत्तम'), navamsaStrong: T('strong in navamsa|नवांश में बली|नवमांशात बलवान'), navamsaWeak: T('weak in navamsa|नवांश में निर्बल|नवमांशात दुर्बल'),
  digbala: T('directional strength|दिग्बल|दिग्बल'), combust: T('combust|अस्त|अस्त'), bavHigh: T('good ashtakavarga support|अष्टकवर्ग का साथ|अष्टकवर्गाची साथ'),
  bavLow: T('low ashtakavarga support|अष्टकवर्ग का कम साथ|अष्टकवर्गाची कमी साथ'), upachaya: T('in a growth house|उपचय भाव में|उपचय स्थानात'),
};

export const UI = {
  app: T('Graha Darshan|ग्रह दर्शन|ग्रह दर्शन'),
  lead: T('See where the planets stood when you were born, and read your bhavishya.|देखिए आपके जन्म के समय ग्रह कहाँ थे, और पढ़िए अपना भविष्य।|तुमच्या जन्मवेळी ग्रह कुठे होते ते पाहा, आणि वाचा तुमचे भविष्य.'),
  name: T('Name|नाम|नाव'), date: T('Birth date|जन्म तिथि|जन्मतारीख'), time: T('Birth time|जन्म समय|जन्मवेळ'),
  noTime: T('I don’t know the time|मुझे समय नहीं पता|मला वेळ माहीत नाही'), place: T('Birth place|जन्म स्थान|जन्मस्थळ'),
  placeHint: T('Start typing a city|शहर का नाम लिखें (अंग्रेज़ी में)|शहराचे नाव लिहा (इंग्रजीत)'),
  manual: T('Enter coordinates instead|निर्देशांक स्वयं भरें|अक्षांश-रेखांश स्वतः भरा'), lat: T('Latitude|अक्षांश|अक्षांश'), lon: T('Longitude|देशांतर|रेखांश'), zone: T('Time zone|समय क्षेत्र|वेळ क्षेत्र'),
  go: T('Show my kundli|मेरी कुंडली दिखाएँ|माझी कुंडली दाखवा'), edit: T('Change details|विवरण बदलें|तपशील बदला'),
  privacy: T('Nothing is stored or sent. Close the tab and it is gone.|कुछ भी सहेजा या भेजा नहीं जाता। टैब बंद करते ही सब मिट जाता है।|काहीही साठवले किंवा पाठवले जात नाही. टॅब बंद केला की सगळे पुसले जाते.'),
  privacyAds: T('Your birth details are never saved or sent. Ads on this site may use cookies.|आपका जन्म विवरण न सहेजा जाता है, न भेजा जाता है। इस साइट के विज्ञापन कुकीज़ का उपयोग कर सकते हैं।|तुमचे जन्म तपशील साठवले किंवा पाठवले जात नाहीत. या साइटवरील जाहिराती कुकीज वापरू शकतात.'),
  privacyLink: T('Privacy|गोपनीयता|गोपनीयता'), ad: T('Advertisement|विज्ञापन|जाहिरात'),
  sample: T('Sample chart|नमूना कुंडली|नमुना कुंडली'), sampleNote: T('This is a sample chart. Enter your own details above.|यह नमूना कुंडली है। ऊपर अपना विवरण भरें।|ही नमुना कुंडली आहे. वर तुमचे तपशील भरा.'),
  sky: T('Sky|आकाश|आकाश'), wheel: T('Wheel|राशिचक्र|राशिचक्र'), kundli: T('Kundli|कुंडली|कुंडली'),
  birth: T('Birth|जन्म|जन्म'), today: T('Today|आज|आज'), play: T('Play|चलाएँ|चालवा'), pause: T('Pause|रोकें|थांबवा'),
  timeline: T('Move through your dasha periods|दशा काल में आगे-पीछे जाएँ|दशा काळात पुढे-मागे जा'),
  atBirth: T('At birth|जन्म के समय|जन्मवेळी'), zoomIn: T('Zoom in|पास लाएँ|जवळ आणा'), zoomOut: T('Zoom out|दूर करें|दूर करा'), close: T('Close|बंद करें|बंद करा'),
  hintSky: T('The sky from your birthplace. Drag to look around.|आपके जन्म स्थान से आकाश। घुमाने के लिए खींचें।|तुमच्या जन्मस्थळावरून आकाश. फिरवण्यासाठी ओढा.'),
  hintTap: T('Tap a planet to see its drishti.|दृष्टि देखने के लिए ग्रह पर टैप करें।|दृष्टी पाहण्यासाठी ग्रहावर टॅप करा.'),
  lagna: T('Lagna|लग्न|लग्न'), rashi: T('Moon sign|चंद्र राशि|चंद्र रास'), nak: T('Nakshatra|नक्षत्र|नक्षत्र'), pada: T('pada|चरण|चरण'),
  unknown: T('Needs birth time|जन्म समय चाहिए|जन्मवेळ हवी'),
  vara: T('Weekday|वार|वार'), tithi: T('Tithi|तिथि|तिथी'), yoga: T('Yoga|योग|योग'), karana: T('Karana|करण|करण'), sunrise: T('Sunrise|सूर्योदय|सूर्योदय'),
  shukla: T('Shukla|शुक्ल|शुक्ल'), krishna: T('Krishna|कृष्ण|कृष्ण'),
  chart: T('Birth chart|जन्म कुंडली|जन्मकुंडली'), navamsa: T('Navamsa (D9)|नवांश (D9)|नवमांश (D9)'), moonChart: T('Moon chart|चंद्र कुंडली|चंद्र कुंडली'),
  positions: T('Planet positions|ग्रह स्थिति|ग्रहस्थिती'), planet: T('Planet|ग्रह|ग्रह'), sign: T('Sign|राशि|रास'), degree: T('Degree|अंश|अंश'), house: T('House|भाव|स्थान'), state: T('Condition|स्थिति|अवस्था'),
  retro: T('retrograde|वक्री|वक्री'), strength: T('Strength|बल|बल'),
  sav: T('Sarvashtakavarga, house by house|सर्वाष्टकवर्ग, भाव अनुसार|सर्वाष्टकवर्ग, स्थानानुसार'),
  savNote: T('Points out of 337 in total. 28 is average; above 30 a house gives easily.|कुल 337 बिंदु। 28 औसत है; 30 से ऊपर भाव सहज फल देता है।|एकूण 337 बिंदू. 28 सरासरी; 30 च्या वर स्थान सहज फळ देते.'),
  bhavishya: T('Your bhavishya|आपका भविष्य|तुमचे भविष्य'), nature: T('Your nature|आपका स्वभाव|तुमचा स्वभाव'), why: T('Why|कारण|कारण'),
  now: T('The period you are in|आपकी वर्तमान दशा|तुमची सध्याची दशा'), ahead: T('What comes next|आगे क्या है|पुढे काय'),
  gochar: T('Slow planets today, from your Moon|आज के धीमे ग्रह, आपके चंद्र से|आजचे मंद ग्रह, तुमच्या चंद्रापासून'),
  yogas: T('Yogas and doshas in this chart|कुंडली के योग और दोष|कुंडलीतील योग आणि दोष'), noYogas: T('No major classical yoga stands out.|कोई प्रमुख योग नहीं दिखता।|कोणताही ठळक योग दिसत नाही.'),
  soft: T('mild here|यहाँ हल्का|इथे सौम्य'), remedies: T('Simple remedies|सरल उपाय|सोपे उपाय'),
  remedyNote: T('For your current period lord and your weakest planet. None of these costs money.|वर्तमान दशा स्वामी और सबसे निर्बल ग्रह के लिए। इनमें कोई ख़र्च नहीं।|सध्याचा दशास्वामी आणि सर्वात दुर्बल ग्रहासाठी. यात कोणताही खर्च नाही.'),
  copy: T('Copy reading|भविष्य कॉपी करें|भविष्य कॉपी करा'), copied: T('Copied|कॉपी हो गया|कॉपी झाले'), copyFail: T('Could not copy. Select the text instead.|कॉपी नहीं हुआ। टेक्स्ट चुनकर कॉपी करें।|कॉपी झाले नाही. मजकूर निवडून कॉपी करा.'), print: T('Print or save PDF|प्रिंट या PDF|प्रिंट किंवा PDF'),
  note: T('Planet positions are calculated astronomically (Lahiri ayanamsa, whole-sign houses, mean node). The bhavishya follows traditional Parashari rules. It is a belief tradition, not science, so do not base health, legal, money or marriage decisions on it alone.|ग्रह स्थिति खगोलीय गणना से है (लाहिरी अयनांश, राशि-भाव, मध्यम राहु)। भविष्य पारंपरिक पाराशरी नियमों पर आधारित है। यह आस्था की परंपरा है, विज्ञान नहीं; स्वास्थ्य, क़ानून, धन या विवाह के निर्णय केवल इसी पर न लें।|ग्रहस्थिती खगोलीय गणनेतून आहे (लाहिरी अयनांश, राशी-स्थान, मध्यम राहू). भविष्य पारंपरिक पाराशरी नियमांवर आधारित आहे. ही श्रद्धेची परंपरा आहे, विज्ञान नाही; आरोग्य, कायदा, पैसा किंवा विवाहाचे निर्णय फक्त यावर घेऊ नका.'),
  noTimeNote: T('Birth time is missing, so houses are read from the Moon, and dasha dates may shift by months or even years.|जन्म समय नहीं है, इसलिए भाव चंद्र से देखे गए हैं और दशा की तिथियाँ महीनों या वर्षों तक बदल सकती हैं।|जन्मवेळ नाही, म्हणून स्थाने चंद्रापासून पाहिली आहेत आणि दशेच्या तारखा महिने किंवा वर्षांनी बदलू शकतात.'),
  errDate: T('Enter a birth date between 1800 and today.|1800 से आज तक की जन्म तिथि भरें।|1800 ते आजपर्यंतची जन्मतारीख भरा.'), errTime: T('Enter the birth time, or tick that you don’t know it.|जन्म समय भरें, या “समय नहीं पता” चुनें।|जन्मवेळ भरा, किंवा “वेळ माहीत नाही” निवडा.'),
  errPlace: T('Pick your birth place from the list, or enter coordinates.|सूची से जन्म स्थान चुनें, या निर्देशांक भरें।|यादीतून जन्मस्थळ निवडा, किंवा अक्षांश-रेखांश भरा.'), noCity: T('Not in the list. Try the nearest town or enter coordinates.|सूची में नहीं है। पास का शहर चुनें या निर्देशांक भरें।|यादीत नाही. जवळचे शहर निवडा किंवा अक्षांश-रेखांश भरा.'),
  cityFail: T('The city list did not load. Enter coordinates instead.|शहरों की सूची नहीं खुली। निर्देशांक भरें।|शहरांची यादी उघडली नाही. अक्षांश-रेखांश भरा.'),
  no3d: T('3D is not available in this browser. Your charts and reading are below.|इस ब्राउज़र में 3D उपलब्ध नहीं है। कुंडली और भविष्य नीचे है।|या ब्राउझरमध्ये 3D उपलब्ध नाही. कुंडली आणि भविष्य खाली आहे.'),
  source: T('Open source, MIT licence. City data: GeoNames (CC BY 4.0).|ओपन सोर्स, MIT लाइसेंस। शहर डेटा: GeoNames (CC BY 4.0)।|ओपन सोर्स, MIT परवाना. शहर डेटा: GeoNames (CC BY 4.0).'),
};
export const UNTIL = [d => `until ${d}`, d => `${d} तक`, d => `${d} पर्यंत`];
export const PERIOD = [(m, a) => `${m} period, ${a} sub-period`, (m, a) => `${m} महादशा, ${a} अंतर्दशा`, (m, a) => `${m} महादशा, ${a} अंतर्दशा`];
export const IN_HOUSE = [n => `${ORD[0][n - 1]} house`, n => `भाव ${n}`, n => `स्थान ${n}`];
// sentence builders
export const SAY = {
  nak: [(n, t) => `Born under ${n}, you are ${t}.`, (n, t) => `${n} नक्षत्र में जन्मे आप हैं: ${t}।`, (n, t) => `${n} नक्षत्रात जन्मलेले तुम्ही आहात: ${t}.`],
  lord: [
    (p, h, k, t) => h === k ? `${p} rules the ${ORD[0][h - 1]} house and sits in it, so its themes stay concentrated: ${t}.` : `${p} rules the ${ORD[0][h - 1]} house and sits in the ${ORD[0][k - 1]}, tying it to ${t}.`,
    (p, h, k, t) => `${ORD[1][h - 1]} भाव का स्वामी ${p} ${ORD[1][k - 1]} भाव में है। जुड़े विषय: ${t}।`,
    (p, h, k, t) => `${ORD[2][h - 1]} स्थानाचा स्वामी ${p} ${ORD[2][k - 1]} स्थानात आहे. जोडलेले विषय: ${t}.`],
  inside: [l => `In this house: ${l}.`, l => `इस भाव में: ${l}।`, l => `या स्थानात: ${l}.`],
  seen: [l => `Drishti from: ${l}.`, l => `दृष्टि: ${l}।`, l => `दृष्टी: ${l}.`],
  points: [n => `Ashtakavarga ${n} points.`, n => `अष्टकवर्ग ${n} बिंदु।`, n => `अष्टकवर्ग ${n} बिंदू.`],
  career: [t => `Fields that suit you: ${t}.`, t => `उपयुक्त क्षेत्र: ${t}।`, t => `अनुकूल क्षेत्रे: ${t}.`],
  partner: [t => `Your partner is likely to be ${t}.`, t => `जीवनसाथी का स्वभाव: ${t}।`, t => `जोडीदाराचा स्वभाव: ${t}.`],
  focus: [t => `Main focus: ${t}.`, t => `मुख्य विषय: ${t}।`, t => `मुख्य विषय: ${t}.`],
  signify: [t => `Stands for ${t}.`, t => `कारक: ${t}।`, t => `कारक: ${t}.`],
  aspects: [t => `Drishti on ${t}`, t => `दृष्टि: ${t}`, t => `दृष्टी: ${t}`],
  transit: [(p, s, h) => `${p} in ${s}, ${ORD[0][h - 1]} from your Moon`, (p, s, h) => `${p} ${s} राशि में, चंद्र से ${ORD[1][h - 1]} भाव में`, (p, s, h) => `${p} ${s} राशीत, चंद्रापासून ${ORD[2][h - 1]} स्थानात`],
  sadeNow: [(a, b) => `Sade Sati is running, from about ${a} to ${b}. Work slowly and honestly; it rewards discipline.`, (a, b) => `साढ़ेसाती चल रही है, लगभग ${a} से ${b} तक। धीरे और ईमानदारी से काम करें; यह अनुशासन का फल देती है।`, (a, b) => `साडेसाती सुरू आहे, साधारण ${a} ते ${b}. हळू आणि प्रामाणिकपणे काम करा; ती शिस्तीचे फळ देते.`],
  sadeNext: [(a, b) => `Sade Sati is not running. The next one is from about ${a} to ${b}.`, (a, b) => `अभी साढ़ेसाती नहीं है। अगली लगभग ${a} से ${b} तक।`, (a, b) => `सध्या साडेसाती नाही. पुढची साधारण ${a} ते ${b}.`],
  skyOn: [d => `Sky on ${d}`, d => `${d} का आकाश`, d => `${d} चे आकाश`],
};
