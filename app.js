// Localized UI strings
const translations = {
  tr: {
    title: "Karakter Stüdyosu & Metot Görselleştirici",
    subtitle: "Yaratıcı hand-drawn illüstrasyonlar tasarlayın ve生图 prompts oluşturun",
    charStudio: "Karakter Stüdyosu",
    addChar: "+ Yeni Karakter",
    metaphorComposer: "İllüstrasyon Oluşturucu",
    conceptLabel: "İllüstrasyon Konsepti / Fikri",
    conceptPlaceholder: "Örn: Başarı düz bir çizgi değildir, bir deneme yanılma döngüsüdür...",
    charLabel: "Karakter Seçin",
    langLabel: "İllüstrasyon Dili",
    layoutLabel: "Düzen / Yapı Tipi",
    labelsLabel: "Etiketler (Virgülle Ayırın)",
    labelsPlaceholder: "Örn: Başlangıç, Deneme, Hata, Başarı",
    accentLabel: "Vurgu Rengi",
    btnGenerate: "Görsel Promptunu Derle",
    promptTitle: "Derlenmiş Görsel Model Promptu (DALL-E 3 / Imagen)",
    galleryTitle: "İlham Galerisi (Showcase)",
    gallerySubtitle: "Farklı karakterler ve TR/EN dillerinde önceden üretilmiş örnekler",
    custombadge: "Özel",
    builtbadge: "Yerleşik",
    omerbadge: "Ömer'in Karakteri",
    copySuccess: "Kopyalandı!",
    copyBtn: "Kopyala",
    btnCancel: "İptal",
    btnSave: "Kaydet",
    nameLabel: "Karakter Adı",
    descLabel: "Kısa Açıklama",
    dnaLabel: "Karakter Prompt DNA (Görsel Özellikleri)",
    dnaPlaceholder: "A small boxy robot with one lens eye and thin legs...",
    editChar: "Karakteri Düzenle",
    deleteConfirm: "Bu karakteri silmek istediğinize emin misiniz?",
    promptCopied: "Prompt panoya kopyalandı!",
    charNamePlaceholder: "Karakter Adı...",
    charDescPlaceholder: "Örn: Teknik ve analiz işleri için çalışkan robot...",
  },
  en: {
    title: "Character Studio & Metaphor Composer",
    subtitle: "Design hand-drawn conceptual illustrations and compile generation prompts",
    charStudio: "Character Studio",
    addChar: "+ New Character",
    metaphorComposer: "Illustration Composer",
    conceptLabel: "Illustration Concept / Idea",
    conceptPlaceholder: "e.g., Success is not a straight line, it is a trial and error loop...",
    charLabel: "Select Character",
    langLabel: "Illustration Language",
    layoutLabel: "Layout / Structure Type",
    labelsLabel: "Labels (Comma-separated)",
    labelsPlaceholder: "e.g., Start, Trial, Error, Success",
    accentLabel: "Accent Color",
    btnGenerate: "Compile Image Prompt",
    promptTitle: "Compiled Image Model Prompt (DALL-E 3 / Imagen)",
    galleryTitle: "Inspiration Gallery (Showcase)",
    gallerySubtitle: "Pre-generated examples using various characters and TR/EN annotations",
    custombadge: "Custom",
    builtbadge: "Built-in",
    omerbadge: "Omer's Character",
    copySuccess: "Copied!",
    copyBtn: "Copy",
    btnCancel: "Cancel",
    btnSave: "Save",
    nameLabel: "Character Name",
    descLabel: "Short Description",
    dnaLabel: "Character Prompt DNA (Visual description)",
    dnaPlaceholder: "A small boxy robot with one lens eye and thin legs...",
    editChar: "Edit Character",
    deleteConfirm: "Are you sure you want to delete this character?",
    promptCopied: "Prompt copied to clipboard!",
    charNamePlaceholder: "Character Name...",
    charDescPlaceholder: "e.g., Diligent robot for analytical and code tasks...",
  }
};

let currentLanguage = 'tr';

// Default characters list
const defaultCharacters = [
  {
    id: 'robo',
    name: 'Robo',
    badge: 'built-in',
    desc: 'Teknik ve akış şemaları için tek gözlü, tekerlek bacaklı sevimli robot.',
    descEn: 'A tiny one-eyed robot with wheels for technical and flow diagrams.',
    dna: 'A small boxy hand-drawn robot character (Robo) with a single round lens camera eye, a thin wire antenna on its head, and tiny thin stick legs ending in small wheels. It is drawn with sketchy black outlines.',
    image: 'assets/gallery/robo_success_process.png'
  },
  {
    id: 'lulu',
    name: 'Lulu',
    badge: 'built-in',
    desc: 'Düşünce süreçleri ve yaratıcı beyin fırtınaları için uçuşan bir bulut.',
    descEn: 'A tiny floating cloud character for thought processes and creative brainstorms.',
    dna: 'A small hand-drawn floating cloud creature (Lulu) with two simple dot eyes and tiny thin line legs. It has a sketchy, puffy outline and floats slightly.',
    image: 'assets/gallery/lulu_ai_thought.png'
  },
  {
    id: 'kubi',
    name: 'Kubi',
    badge: 'built-in',
    desc: 'Veritabanı, depolama ve ağır yük taşıma temaları için karton kutu.',
    descEn: 'A tiny cardboard box character for databases, storage, and heavy lifting.',
    dna: 'A small hand-drawn cardboard box character (Kubi) with open flap ears at the top, simple dot eyes on the front, and thin line arms and legs. It is sketched with clean black ink outlines.',
    image: 'assets/gallery/kubi_load_planning.png'
  },
  {
    id: 'xiaohei',
    name: 'Xiaohei',
    badge: 'built-in',
    desc: 'Orijinal siyah silüetli, absürt işler yapan operasyon karakteri.',
    descEn: 'The original solid-black silhouette character performing absurd operational tasks.',
    dna: 'A small solid-black creature (Xiaohei) with a slightly uneven hand-drawn body shape, two white dot eyes, and very thin stick legs.',
    image: 'assets/gallery/xiaohei_server_deploy.png'
  },
  {
    id: 'mimo',
    name: 'Mimo',
    badge: 'built-in',
    desc: 'Bağlantı kurma ve veri eşleştirme süreçleri için hafif yorgun minik mıknatıs.',
    descEn: 'A small tired horseshoe magnet character for connections and data matching.',
    dna: 'A small deadpan horseshoe magnet character named Mimo, with a simple U-shaped body, two tiny dot eyes placed near the top curve, short stick-like arms, and tiny tired legs. The magnet tips are slightly uneven and hand-drawn, giving it a serious but awkward personality. Minimalist black wobbly sketch lines on a pure white background.',
    image: 'assets/gallery/mimo_data_matching.png'
  },
  {
    id: 'ayna',
    name: 'Ayna',
    badge: 'omer',
    desc: 'Cevap veren değil, karşısındakine kendi düşüncesini gösteren ayna. Mentorluk ve rehberlik için tasarlanmıştır.',
    descEn: 'A reflective hand mirror showing others their own thinking. Designed for mentoring and guidance.',
    dna: 'A small deadpan hand mirror character named Ayna, with a simple oval mirror body, two tiny dot eyes reflected inside the mirror surface, a short handle as its body, tiny stick arms, and small uneven legs. The mirror surface is almost empty, with only a few subtle blue wobbly reflection lines. Minimalist black wobbly hand-drawn outlines on a pure white background.',
    image: 'assets/gallery/ayna_portfolio_mentor.png'
  },
  {
    id: 'pusula',
    name: 'Pusula',
    badge: 'omer',
    desc: 'Karmaşık organizasyonlar içinde yön bulmaya çalışan küçük ve ciddi pusula. Danışmanlık ve süreçler için tasarlanmıştır.',
    descEn: 'A small serious compass looking for direction in complex organizations. Designed for consulting and product strategy.',
    dna: 'A small deadpan compass character named Pusula, with a simple round compass body, two tiny dot eyes inside the dial, short stick-like arms, and tiny uneven legs. The needle inside the compass is slightly crooked but confidently pointing forward. Minimalist black wobbly hand-drawn outlines on a pure white background.',
    image: 'assets/gallery/pusula_ux_consultant.png'
  },
  {
    id: 'kivilcim',
    name: 'Kıvılcım',
    badge: 'omer',
    desc: 'Cebinde küçük fikirler taşıyan, ciddi yüzlü minik kibrit/ateş karakteri. Başlangıçlar ve MVP sahneleri için tasarlanmıştır.',
    descEn: 'A small deadpan matchstick character with a tiny flame. Designed for starting new products and MVP stages.',
    dna: 'A small deadpan matchstick character named Kivilcim, with a thin simple body, a tiny burnt match head shaped like a small flame, two dot eyes on the match head, short stick arms, and tiny tired legs. The flame is not dramatic, just a small stubborn orange spark. Minimalist black wobbly hand-drawn outlines on a pure white background.',
    image: 'assets/gallery/kivilcim_startup_founder.png'
  },
  {
    id: 'tikir',
    name: 'Tıkır',
    badge: 'omer',
    desc: 'Sırtında küçük vidalar, kablolar taşıyan minik tornavida. Vibecoding ve hızlı prototipler için tasarlanmıştır.',
    descEn: 'A small deadpan screwdriver character named Tikir. Designed for vibecoding, fast prototyping, and micro products.',
    dna: 'A small deadpan screwdriver character named Tikir, with a simple vertical screwdriver body, two tiny dot eyes on the handle, short stick-like arms, tiny tired legs, and a few small loose screws floating around it. The handle has one small patch mark. Minimalist black wobbly hand-drawn outlines on a pure white background.',
    image: 'assets/gallery/tikir_indie_developer.png'
  },
  {
    id: 'masa',
    name: 'Masa',
    badge: 'omer',
    desc: 'Üzerinde küçük notlar, kararlar taşıyan minik masa. UX yönetimi ve ekip koordinasyonu sahneleri için tasarlanmıştır.',
    descEn: 'A small deadpan table character named Masa. Designed for UX management, team coordination, and design operations.',
    dna: 'A small deadpan table character named Masa, with a simple rectangular tabletop body, two tiny dot eyes on the front edge, four slightly uneven thin legs, and a few tiny sticky notes and pebbles resting on top. Minimalist black wobbly hand-drawn outlines on a pure white background.',
    image: 'assets/gallery/masa_ux_manager.png'
  },
  {
    id: 'fener',
    name: 'Fener',
    badge: 'omer',
    desc: 'Karanlık noktaları aydınlatan küçük el feneri. UX eğitimi, workshoplar ve karmaşık konuları sadeleştirme için tasarlanmıştır.',
    descEn: 'A small serious flashlight illuminating dark spots. Designed for UX education, workshops, and simplifying complex topics.',
    dna: 'A small deadpan flashlight character named Fener, with a simple cylindrical body, two tiny dot eyes near the lens, short stick-like arms, and tiny uneven legs. The flashlight beam is minimal and soft, shown with a few thin blue or orange hand-drawn lines. Minimalist black wobbly hand-drawn outlines on a pure white background.',
    image: 'assets/gallery/fener_ux_instructor.png'
  }
];

// Pre-generated showcase gallery items
const galleryItems = [
  {
    id: 'g1',
    image: 'assets/gallery/robo_success_process.png',
    concept: 'Başarı düz bir çizgi değildir, deneme yanılma sürecidir.',
    conceptEn: 'Success is not a straight line, it is a trial-and-error process.',
    character: 'Robo',
    language: 'tr',
    layout: 'Metaphor / Map',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small boxy hand-drawn robot character (Robo) with a single round lens camera eye, a thin antenna, and tiny thin stick legs ending in small wheels. Robo is climbing a wobbly spiral ladder. Labels: 'BAŞLANGIÇ' (start) next to the bottom, 'DENEME' (trial) and 'HATA' (error) on the ladder steps, and 'BAŞARI' (success) at the top. Color use: Black lines and Robo, Orange spiral line for the ladder, Red for the label 'HATA', Blue for the label 'BAŞARI'. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g2',
    image: 'assets/gallery/lulu_ai_thought.png',
    concept: 'Understanding AI thought process is like opening a box of light.',
    conceptEn: 'Understanding AI thought process is like opening a box of light.',
    character: 'Lulu',
    language: 'en',
    layout: 'Workflow',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in English. A small hand-drawn floating cloud creature (Lulu) with two simple dot eyes and tiny thin line legs. Lulu is floating slightly, looking into a box. The box has a glowing orange light beam coming out of it. Labels: 'AI INPUT' pointing to a paper going into the box, 'THINKING' inside a blue cloud bubble coming from Lulu's head, and 'LIGHT' pointing to the orange beam. Color use: Black lines and Lulu, Orange for the light beam, Blue for the thought bubble. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g3',
    image: 'assets/gallery/kubi_load_planning.png',
    concept: 'Bilgi yükünü taşımak, doğru planlama gerektirir.',
    conceptEn: 'Carrying the load of information requires proper planning.',
    character: 'Kubi',
    language: 'tr',
    layout: 'Character State / Path',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small cardboard box character (Kubi) with flap ears, simple dot eyes, and thin limbs. Kubi is carrying a huge stack of heavy papers with a rope around them. Kubi is walking along a line. Labels: 'BİLGİ YÜKÜ' (info load) pointing to the stack, 'PLAN' pointing to the line Kubi is walking on, and 'HEDEF' (target) at the end of the line. Color use: Black lines and Kubi, Orange for the line and 'PLAN', Red for 'BİLGİ YÜKÜ', Blue for 'HEDEF'. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g4',
    image: 'assets/gallery/xiaohei_server_deploy.png',
    concept: 'Deploying a server requires pulling a huge lever.',
    conceptEn: 'Deploying a server requires pulling a huge lever.',
    character: 'Xiaohei',
    language: 'en',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in English. A small solid-black creature (Xiaohei) with two white dot eyes and very thin stick legs. Xiaohei is pulling a huge mechanical lever attached to a simple hand-drawn server cabinet. Labels: 'DEPLOY' pointing to the lever, 'SERVER' pointing to the cabinet, and 'RUNNING' pointing to a small orange status indicator light. Color use: Black lines and Xiaohei, Orange for the 'DEPLOY' path arrow, Red for 'SERVER' outline, Blue for 'RUNNING' label. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g5',
    image: 'assets/gallery/mimo_data_matching.png',
    concept: 'Mimo, veri eşleştirme sürecinde benzer parçaları birbirine çekiyor.',
    conceptEn: 'Mimo pulls related data fragments together in a matching process.',
    character: 'Mimo',
    language: 'tr',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small deadpan horseshoe magnet character (Mimo) with a U-shaped body, tiny dot eyes near the top curve, short arms, and tiny tired legs. Mimo is standing, drawing data fragments towards its magnetic tips. Some data fragments are being pulled along orange curves. One red fragment doesn't fit. Labels: 'VERİ' (data) pointing to a fragment, 'ÇEKİM' (attraction) pointing to the orange field line, and 'HATA' (error) pointing to the red mismatch. Color use: Black lines and Mimo, Orange for the attraction path lines, Red for the label 'HATA' and the red fragment, Blue for the label 'VERİ'. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g6',
    image: 'assets/gallery/ayna_portfolio_mentor.png',
    concept: 'Ayna, tasarımcının portfolyo karmaşasını görmesini ve sadeleştirmesini sağlıyor.',
    conceptEn: 'Ayna helps a designer see and simplify their portfolio chaos.',
    character: 'Ayna',
    language: 'tr',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small deadpan hand mirror character (Ayna) with a simple oval mirror body, two tiny dot eyes reflected inside the mirror surface, a short handle body, tiny stick arms, and small uneven legs. Ayna is standing in front of a messy pile of portfolio fragments (tiny project cards, arrows, dots, and broken lines). In Ayna's mirror reflection, the same fragments become a simple, clear sequence of three shapes. Use wobbly blue reflection lines inside the mirror. One orange arrow indicates the improved story path. Labels: 'KARMAŞA' (chaos) pointing to the messy pile, 'NETLİK' (clarity) pointing to the reflection, and 'YOL' (path) pointing to the orange arrow. Color use: Black lines and Ayna, Orange for the path line, Blue for the reflection details. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g7',
    image: 'assets/gallery/pusula_ux_consultant.png',
    concept: 'Pusula, karmaşık ürün sinyalleri arasında yönü bularak organizasyonu hizalıyor.',
    conceptEn: 'Pusula finds the direction amid messy product signals to align the organization.',
    character: 'Pusula',
    language: 'tr',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small deadpan compass character (Pusula) with a round compass body, two tiny dot eyes inside the dial, short stick-like arms, and small uneven legs. The compass needle is slightly crooked but pointing confidently forward. Pusula is standing in the middle of a messy field of abstract product signals (user notes, tangled black lines, boxes, dots). A few thin orange lines show a clear path emerging from the messy signals. Labels: 'SİNYAL' (signal) pointing to the messy pile, 'YÖN' (direction) pointing to the orange path, and 'Pusula' pointing to the character. Color use: Black lines and Pusula, Orange for the path lines, Blue for a few tiny dots around dial. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g8',
    image: 'assets/gallery/kivilcim_startup_founder.png',
    concept: 'Kıvılcım, küçük bir sinyalden bir ürün ve MVP yolculuğu başlatıyor.',
    conceptEn: 'Kivilcim starts a product and MVP journey from a tiny signal.',
    character: 'Kıvılcım',
    language: 'tr',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small deadpan matchstick character (Kivilcim) with a thin matchstick body, a tiny burnt match head with two dot eyes, short stick arms, and small tired legs. A small orange spark is coming from the top of the match head. Kivilcim is standing beside a huge empty white space, looking at a tiny seed, a rough product box, an unfinished path, and two uncertain arrows. Labels: 'SİNYAL' (signal) pointing to the seed, 'MVP' pointing to the rough box, and 'Kıvılcım' pointing to the character. Color use: Black lines and Kivilcim, Orange for the spark and path, Blue for the label 'MVP'. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g9',
    image: 'assets/gallery/tikir_indie_developer.png',
    concept: 'Tıkır, hızlı prototip üretirken vidaları sıkarak bir aracı çalıştırıyor.',
    conceptEn: 'Tikir tightens screws while building a prototype to get a micro-tool working.',
    character: 'Tıkır',
    language: 'tr',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small deadpan screwdriver character (Tikir) with a simple vertical screwdriver body, two tiny dot eyes on the handle, short stick-like arms, and small tired legs. Tikir is tightening a tiny screw on a simple abstract machine made of three boxes, one small gear, and one loose cable. Labels: 'ARAÇ' (tool) pointing to the machine, 'YAMA' (patch) pointing to the loose cable, and 'Tıkır' pointing to the character. Color use: Black lines and Tikir, Orange for the line showing the machine started working, Red for the label 'YAMA' and the loose cable, Blue for the label 'ARAÇ'. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g10',
    image: 'assets/gallery/masa_ux_manager.png',
    concept: 'Masa, ekip ritüellerini ve önceliklerini düzenli bir akışta tutuyor.',
    conceptEn: 'Masa organizes design team rituals and priorities in a structured flow.',
    character: 'Masa',
    language: 'tr',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. A small deadpan table character (Masa) with a simple rectangular tabletop body, two tiny dot eyes on the front edge, and four slightly uneven thin legs. Several tiny abstract team signals (small notes, dots, arrows, tiny pebbles, and a simple timeline) are arranged on top of Masa. Labels: 'RİTÜEL' (ritual) pointing to the timeline, 'ÖNCELİK' (priority) pointing to a sticky note, and 'Masa' pointing to the character. Color use: Black lines and Masa, Orange for the line connecting notes into a flow, Blue for a small circle above the table. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  },
  {
    id: 'g11',
    image: 'assets/gallery/fener_ux_instructor.png',
    concept: 'Fener, karanlıkta kalan karmaşık bir konuyu ışığıyla aydınlatıp sadeleştiriyor.',
    conceptEn: 'Fener illuminates a confusing, complex topic with its light beam to simplify it.',
    character: 'Fener',
    language: 'tr',
    layout: 'Metaphor',
    prompt: `Generate one standalone 16:9 horizontal conceptual illustration. Flat pure white background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy feel. Lots of empty negative white space. Sparse, clean handwritten labels in Turkish. Show Fener, a small deadpan flashlight character, pointing a soft beam toward a tangled group of simple black lines, dots, and arrows. Inside the beam, the tangled lines become a clean, simple path. Fener has a cylindrical flashlight body, two tiny dot eyes near the lens, short stick arms, and small uneven legs. Labels: 'KARMAŞIK' (complex) pointing to the tangled lines, 'SADE' (simple) pointing to the clarified path, and 'Fener' pointing to the character. Color use: Black lines and Fener, Blue lines for the light beam outline, and Orange for the clarified path line. Extremely minimal and clean, no shading, no gradients, no 3D effects.`
  }
];

let characters = [...defaultCharacters];
let editingCharacterId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  loadCharacters();
  initLanguage();
  renderCharacters();
  populateCharacterSelect();
  renderGallery();
  setupEventListeners();
  compilePrompt();
});

// Load characters from LocalStorage
function loadCharacters() {
  const saved = localStorage.getItem('custom_characters');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Combine defaults with custom ones
      characters = [...defaultCharacters, ...parsed];
    } catch (e) {
      console.error("Error parsing saved characters", e);
    }
  }
}

// Save custom characters to LocalStorage
function saveCharacters() {
  const customs = characters.filter(c => c.badge !== 'built-in');
  localStorage.setItem('custom_characters', JSON.stringify(customs));
}

// Initialize Language from local state
function initLanguage() {
  const trBtn = document.getElementById('lang-tr');
  const enBtn = document.getElementById('lang-en');
  
  trBtn.addEventListener('click', () => setUILanguage('tr'));
  enBtn.addEventListener('click', () => setUILanguage('en'));
  
  // Set default active button class
  if (currentLanguage === 'tr') {
    trBtn.classList.add('active');
    enBtn.classList.remove('active');
  } else {
    enBtn.classList.add('active');
    trBtn.classList.remove('active');
  }
  updateTexts();
}

function setUILanguage(lang) {
  currentLanguage = lang;
  document.getElementById('lang-tr').classList.toggle('active', lang === 'tr');
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');
  updateTexts();
  renderCharacters();
  renderGallery();
  compilePrompt();
}

// Update UI texts based on current language
function updateTexts() {
  const t = translations[currentLanguage];
  
  // Text content updates
  document.getElementById('ui-title').textContent = t.title;
  document.getElementById('ui-subtitle').textContent = t.subtitle;
  document.getElementById('ui-char-studio').childNodes[0].textContent = t.charStudio;
  document.getElementById('btn-add-char').textContent = t.addChar;
  document.getElementById('ui-composer-title').textContent = t.metaphorComposer;
  
  document.querySelector('label[for="concept-input"]').textContent = t.conceptLabel;
  document.getElementById('concept-input').placeholder = t.conceptPlaceholder;
  
  document.querySelector('label[for="char-select"]').textContent = t.charLabel;
  document.querySelector('label[for="prompt-lang-select"]').textContent = t.langLabel;
  document.querySelector('label[for="layout-select"]').textContent = t.layoutLabel;
  
  document.querySelector('label[for="labels-input"]').textContent = t.labelsLabel;
  document.getElementById('labels-input').placeholder = t.labelsPlaceholder;
  
  document.querySelector('label[for="accent-select"]').textContent = t.accentLabel;
  document.getElementById('btn-compile').textContent = t.btnGenerate;
  document.getElementById('ui-prompt-title').textContent = t.promptTitle;
  
  document.getElementById('ui-gallery-title').textContent = t.galleryTitle;
  document.getElementById('ui-gallery-subtitle').textContent = t.gallerySubtitle;
  
  // Form Labels
  document.getElementById('form-title').textContent = editingCharacterId ? t.editChar : t.addChar;
  document.querySelector('label[for="char-name"]').textContent = t.nameLabel;
  document.getElementById('char-name').placeholder = t.charNamePlaceholder;
  document.querySelector('label[for="char-desc"]').textContent = t.descLabel;
  document.getElementById('char-desc').placeholder = t.charDescPlaceholder;
  document.querySelector('label[for="char-dna"]').textContent = t.dnaLabel;
  document.getElementById('char-dna').placeholder = t.dnaPlaceholder;
  
  document.getElementById('btn-form-save').textContent = t.btnSave;
  document.getElementById('btn-form-cancel').textContent = t.btnCancel;
}

// Render Character Cards
function renderCharacters() {
  const container = document.getElementById('character-list-container');
  container.innerHTML = '';
  
  const t = translations[currentLanguage];
  
  characters.forEach(char => {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.id = `char-card-${char.id}`;
    
    // Check if this character is currently selected in form select
    const selectedCharId = document.getElementById('char-select').value;
    if (selectedCharId === char.id) {
      card.classList.add('active-char');
    }
    
    let badgeText = '';
    let badgeStyle = '';
    if (char.badge === 'built-in') {
      badgeText = t.builtbadge;
      badgeStyle = 'background-color: #E5E7EB; color: #374151;';
    } else if (char.badge === 'omer') {
      badgeText = t.omerbadge;
      badgeStyle = 'background-color: #ccff00; color: #111827; border: 1px solid #111827; font-weight: 700;';
    } else {
      badgeText = t.custombadge;
      badgeStyle = 'background-color: rgba(59, 130, 246, 0.1); color: var(--primary);';
    }
    const description = currentLanguage === 'tr' ? char.desc : (char.descEn || char.desc);
    
    let actionButtons = '';
    if (char.badge !== 'built-in' && char.badge !== 'omer') {
      actionButtons = `
        <div class="character-actions">
          <button class="btn-action btn-edit" onclick="editCharacter('${char.id}')">${t.btnSave.replace('Kaydet', 'Düzenle').replace('Save', 'Edit')}</button>
          <button class="btn-action btn-delete" onclick="deleteCharacter('${char.id}')">${t.btnCancel.replace('İptal', 'Sil').replace('Cancel', 'Delete')}</button>
        </div>
      `;
    }
    
    card.innerHTML = `
      <div>
        <div class="character-header">
          <span class="character-name">${char.name}</span>
          <span class="character-badge" style="${badgeStyle}">${badgeText}</span>
        </div>
        <p class="character-desc">${description}</p>
        <div class="character-dna">${char.dna}</div>
      </div>
      ${actionButtons}
    `;
    
    // Clicking card selects it for prompt compilation
    card.addEventListener('click', (e) => {
      // Don't trigger selection if clicking edit/delete buttons
      if (e.target.classList.contains('btn-action')) return;
      
      document.getElementById('char-select').value = char.id;
      
      // Update active picker styling
      document.querySelectorAll('.char-picker-item').forEach(el => el.classList.remove('active'));
      const activePicker = document.querySelector(`.char-picker-item[data-id="${char.id}"]`);
      if (activePicker) {
        activePicker.classList.add('active');
      }
      
      updateActiveCardStyle(char.id);
      compilePrompt();
    });
    
    container.appendChild(card);
  });
}

function updateActiveCardStyle(selectedId) {
  document.querySelectorAll('.character-card').forEach(card => {
    card.classList.remove('active-char');
  });
  const activeCard = document.getElementById(`char-card-${selectedId}`);
  if (activeCard) {
    activeCard.classList.add('active-char');
  }
}

// Populate Character Select grid
function populateCharacterSelect() {
  const container = document.getElementById('char-picker-container');
  const hiddenInput = document.getElementById('char-select');
  let currentValue = hiddenInput.value;
  
  container.innerHTML = '';
  
  characters.forEach(char => {
    const item = document.createElement('div');
    item.className = 'char-picker-item';
    item.dataset.id = char.id;
    
    let imgHtml = '';
    if ((char.badge === 'built-in' || char.badge === 'omer') && char.image) {
      imgHtml = `<img src="${char.image}" alt="${char.name}" class="char-picker-img">`;
    } else {
      imgHtml = `<div class="char-picker-avatar">${char.name.charAt(0)}</div>`;
    }
    
    item.innerHTML = `
      ${imgHtml}
      <span class="char-picker-name">${char.name}</span>
    `;
    
    item.addEventListener('click', () => {
      hiddenInput.value = char.id;
      
      document.querySelectorAll('.char-picker-item').forEach(el => el.classList.remove('active'));
      item.classList.add('active');
      
      updateActiveCardStyle(char.id);
      compilePrompt();
    });
    
    container.appendChild(item);
  });
  
  if (currentValue && characters.some(c => c.id === currentValue)) {
    hiddenInput.value = currentValue;
  } else {
    hiddenInput.value = characters[0].id;
  }
  
  const activeItem = container.querySelector(`.char-picker-item[data-id="${hiddenInput.value}"]`);
  if (activeItem) {
    activeItem.classList.add('active');
  }
  updateActiveCardStyle(hiddenInput.value);
}

// Render Gallery Grid
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';
  
  galleryItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    
    const concept = currentLanguage === 'tr' ? (item.concept || item.conceptEn) : item.conceptEn;
    
    card.innerHTML = `
      <div class="gallery-img-wrapper">
        <img src="${item.image}" alt="${concept}" class="gallery-img" loading="lazy">
      </div>
      <div class="gallery-content">
        <p class="gallery-concept">${concept}</p>
        <div class="gallery-details">
          <span class="gallery-char-tag">${item.character}</span>
          <span class="gallery-lang-tag">${item.language}</span>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => openModal(item));
    grid.appendChild(card);
  });
}

// Set up Event Listeners
function setupEventListeners() {
  // Add Character toggle form
  document.getElementById('btn-add-char').addEventListener('click', () => {
    editingCharacterId = null;
    document.getElementById('character-form').reset();
    document.getElementById('form-title').textContent = translations[currentLanguage].addChar;
    document.getElementById('character-form-container').style.display = 'block';
    document.getElementById('char-name').focus();
  });
  
  document.getElementById('btn-form-cancel').addEventListener('click', () => {
    document.getElementById('character-form-container').style.display = 'none';
    editingCharacterId = null;
  });
  
  // Submit Character form
  document.getElementById('character-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('char-name').value.trim();
    const desc = document.getElementById('char-desc').value.trim();
    const dna = document.getElementById('char-dna').value.trim();
    
    if (!name || !desc || !dna) return;
    
    if (editingCharacterId) {
      // Edit existing custom character
      const idx = characters.findIndex(c => c.id === editingCharacterId);
      if (idx !== -1 && characters[idx].badge !== 'built-in') {
        characters[idx].name = name;
        characters[idx].desc = desc;
        characters[idx].dna = dna;
      }
    } else {
      // Add new character
      const newChar = {
        id: 'custom_' + Date.now(),
        name: name,
        badge: 'custom',
        desc: desc,
        dna: dna
      };
      characters.push(newChar);
    }
    
    saveCharacters();
    populateCharacterSelect();
    renderCharacters();
    document.getElementById('character-form-container').style.display = 'none';
    editingCharacterId = null;
    showToast(translations[currentLanguage].btnSave.replace('Kaydet', 'Karakter kaydedildi').replace('Save', 'Character saved!'));
  });
  
  // Composer Form inputs
  document.getElementById('concept-input').addEventListener('input', compilePrompt);
  document.getElementById('prompt-lang-select').addEventListener('change', compilePrompt);
  document.getElementById('layout-select').addEventListener('change', compilePrompt);
  document.getElementById('labels-input').addEventListener('input', compilePrompt);
  document.getElementById('accent-select').addEventListener('change', compilePrompt);
  
  // Compile button
  document.getElementById('btn-compile').addEventListener('click', () => {
    compilePrompt();
    showToast(translations[currentLanguage].promptCopied);
    copyPromptToClipboard();
  });
  
  // Copy button
  document.getElementById('btn-copy-prompt').addEventListener('click', () => {
    copyPromptToClipboard();
    showToast(translations[currentLanguage].promptCopied);
  });
  
  // Close Modal
  document.getElementById('btn-modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
}

// Edit Character
window.editCharacter = function(id) {
  const char = characters.find(c => c.id === id);
  if (!char || char.badge === 'built-in') return;
  
  editingCharacterId = id;
  document.getElementById('char-name').value = char.name;
  document.getElementById('char-desc').value = char.desc;
  document.getElementById('char-dna').value = char.dna;
  
  document.getElementById('form-title').textContent = translations[currentLanguage].editChar;
  document.getElementById('character-form-container').style.display = 'block';
  document.getElementById('char-name').focus();
};

// Delete Character
window.deleteCharacter = function(id) {
  const t = translations[currentLanguage];
  if (confirm(t.deleteConfirm)) {
    characters = characters.filter(c => c.id !== id);
    saveCharacters();
    populateCharacterSelect();
    renderCharacters();
    compilePrompt();
    showToast(translations[currentLanguage].btnCancel.replace('İptal', 'Karakter silindi').replace('Cancel', 'Character deleted!'));
  }
};

// Real-time Prompt Compiler
function compilePrompt() {
  const concept = document.getElementById('concept-input').value.trim() || "{Concept Details}";
  const charId = document.getElementById('char-select').value;
  const promptLang = document.getElementById('prompt-lang-select').value;
  const layout = document.getElementById('layout-select').value;
  const labelsText = document.getElementById('labels-input').value.trim();
  const accent = document.getElementById('accent-select').value;
  
  const char = characters.find(c => c.id === charId) || characters[0];
  
  let labelSection = "[No labels specified]";
  if (labelsText) {
    labelSection = labelsText.split(',')
      .map(lbl => lbl.trim())
      .filter(lbl => lbl.length > 0)
      .join(' / ');
  }
  
  let colorDetails = "";
  if (accent === 'orange') {
    colorDetails = "Orange for main flow arrows or connecting paths.";
  } else if (accent === 'red') {
    colorDetails = "Red for bottlenecks, warning indicators, or key results.";
  } else if (accent === 'blue') {
    colorDetails = "Blue for thought cloud bubbles, assistant feedback, or system layers.";
  } else {
    colorDetails = "Orange for paths, Red for warning points, and Blue for thought layers.";
  }

  const prompt = `Generate one standalone 16:9 horizontal conceptual illustration.

Style DNA:
Pure white flat background. Minimalist black hand-drawn line art. Slightly wobbly pen lines with a sketchy, draft-like human feel. Lots of empty negative white space. Sparse, clean handwritten labels in ${promptLang === 'tr' ? 'Turkish' : 'English'}. Clean absurd product-sketch aesthetic. NO gradients, NO shadows, NO paper textures, NO canvas grain, NO complex background, NO colorful illustrations, NO 3D rendering.

Character:
${char.dna}
The character must be performing the main action of the metaphor, looking serious and slightly clumsy, and NOT acting as a decorative mascot.

Metaphor & Composition:
Metaphor concept: "${concept}"
Layout type: ${layout}
Composition details: The character is performing the core action that describes the concept. Keep the main subject clustered in 40%-60% of the canvas, leaving at least 35%-40% of the canvas completely blank.

Handwritten Labels (in ${promptLang === 'tr' ? 'Turkish' : 'English'}):
${labelSection}
Write these labels next to their respective components with a small wobbly line pointing to them. Use wobbly hand-written block letters.

Color Palette Constraints:
- Black: Main outlines, character body, main objects, and labels.
- ${colorDetails}
Do not use any other colors. Keep color use extremely sparse and minimal.`;

  document.getElementById('prompt-preview').textContent = prompt;
}

// Copy prompt to clipboard
function copyPromptToClipboard() {
  const text = document.getElementById('prompt-preview').textContent;
  navigator.clipboard.writeText(text).catch(err => {
    console.error("Failed to copy text: ", err);
  });
}

// Show Alert Toast
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 2500);
}

// Modal management
function openModal(item) {
  const overlay = document.getElementById('modal-overlay');
  const img = document.getElementById('modal-img-el');
  const concept = document.getElementById('modal-concept-el');
  const meta = document.getElementById('modal-meta-el');
  const code = document.getElementById('modal-prompt-code');
  
  const currentConcept = currentLanguage === 'tr' ? (item.concept || item.conceptEn) : item.conceptEn;
  
  img.src = item.image;
  img.alt = currentConcept;
  concept.textContent = currentConcept;
  meta.innerHTML = `
    <span class="gallery-char-tag">${item.character}</span>
    <span class="gallery-char-tag" style="color: var(--primary)">Layout: ${item.layout}</span>
    <span class="gallery-lang-tag">${item.language.toUpperCase()}</span>
  `;
  code.textContent = item.prompt;
  
  overlay.classList.add('active');
  
  // Set copy button inside modal
  const modalCopyBtn = document.getElementById('btn-modal-copy');
  modalCopyBtn.onclick = () => {
    navigator.clipboard.writeText(item.prompt).then(() => {
      showToast(translations[currentLanguage].promptCopied);
    });
  };
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('active');
}
