import { ListItemData, PostDetails } from "@/types/types";

export const mockListItem: ListItemData = {
  _id: "1",
  slug: { current: "mezoterapia-iglowa" },
  category: {
    title: "Twarz",
    categorySlug: { current: "twarz" },
  },
  title: "Mezoterapia igłowa",
  summary: "Zabieg nawilżający i odmładzający skórę.",
  mainImage: {
    _type: "image",
    asset: { _ref: "image-1", _type: "reference" },
  },
  altForMainImage: "Zabieg mezoterapii",
  imageData: null,
};

export const mockNavData = {
  treatment: [
    {
      _id: "139d73fa-5222-4f63-a960-54b1cf9158f9",
      slug: {
        _type: "slug",
        current: "laseroterapia",
      },
      title: "Laseroterapia",
    },
    {
      _id: "1cd516a8-2be5-4754-bf9b-4edc0add74f4",
      slug: {
        _type: "slug",
        current: "kosmetologia-estetyczna",
      },
      title: "Kosmetologia estetyczna",
    },
  ],
  training: [
    {
      _id: "b57da1ef-3797-4f11-a096-3d67264ce113",
      slug: {
        _type: "slug",
        current: "podstawy-kosmetologii",
      },
      title: "Podstawy kosmetologii",
    },
  ],
};

export const mockPostDetailsWithTreatment: PostDetails = {
  altForMainImage:
    "Zabieg antycellulitowy urządzeniem Icoone wykonywany na udach pacjentki.",
  category: {
    categorySlug: {
      current: "modelowanie-sylwetki",
    },
    title: "Modelowanie sylwetki",
  },
  mainImage: {
    _type: "image",
    asset: {
      _ref: "image-c1e40df5ca0c876e6a382c8463b1860940a4cff1-600x400-webp",
      _type: "reference",
    },
  },
  mainImageMeta: {
    dimensions: { width: 600, height: 400 },
  },
  postContent: [
    {
      _key: "0a66123d783f",
      _type: "block",
      children: [
        {
          _key: "75571590e636",
          _type: "span",
          marks: ["strong"],
          text: "ICOONE – luksusowy zabieg na ciało, który naprawdę działa",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "28ecfd7c5182",
      _type: "block",
      children: [
        {
          _key: "b0f405d48709",
          _type: "span",
          marks: [],
          text: "W świecie nowoczesnej kosmetologii coraz częściej szukamy zabiegów, które nie tylko przynoszą widoczne efekty, ale również zapewniają komfort, relaks i poczucie wyjątkowości. Tak właśnie działa Icoone® – ekskluzywna technologia modelowania ciała, która zdobyła zaufanie kobiet (i mężczyzn!) na całym świecie. To jeden z niewielu zabiegów, który łączy skuteczność kliniczną z doznaniami typowymi dla rytuałów spa – a wszystko po to, byś mogła poczuć się pięknie, lekko i wyjątkowo w swoim ciele.",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "84c601a51e1e",
      _type: "block",
      children: [
        {
          _key: "0dbfed60f7f7",
          _type: "span",
          marks: ["strong"],
          text: "Czym jest Icoone i dlaczego nazywamy go zabiegiem luksusowym?",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "ce5d4d5c2b93",
      _type: "block",
      children: [
        {
          _key: "15f224786665",
          _type: "span",
          marks: [],
          text: "Icoone to zaawansowana technologia stworzona z myślą o kompleksowej pielęgnacji i regeneracji skóry oraz tkanki podskórnej. W odróżnieniu od klasycznego masażu podciśnieniowego, Icoone wykorzystuje zmechanizowane głowice z mikrootworami, które wykonują aż do 21 600 mikrostymulacji podczas jednej sesji. Efekt? Skóra jest intensywnie masowana, dotleniona, pobudzona do produkcji kolagenu, a tkanka tłuszczowa – rozbijana i stopniowo redukowana. To jednak nie tylko zaawansowana technologia – to także luksusowy rytuał, który odbywa się w przyjemnej atmosferze, na wygodnym łóżku, z użyciem nowoczesnego kombinezonu i indywidualnie dobranego programu. Icoone nie boli, nie powoduje siniaków ani dyskomfortu – zamiast tego daje uczucie ulgi, lekkości i odprężenia. Idealny wybór dla kobiet, które chcą zadbać o ciało na najwyższym poziomie.",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "03900fe4646f",
      _type: "block",
      children: [
        {
          _key: "714242c59e03",
          _type: "span",
          marks: ["strong"],
          text: "Dla kogo jest Icoone?",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "05f93a8f46e2",
      _type: "block",
      children: [
        {
          _key: "dbd868aed986",
          _type: "span",
          marks: [],
          text: "Ten zabieg pokochają osoby, które: ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "1c0d49c9d260",
      _type: "block",
      children: [
        {
          _key: "415915b83dca",
          _type: "span",
          marks: [],
          text: "✔️ chcą wyszczuplić sylwetkę i wymodelować newralgiczne partie ciała (uda, brzuch, pośladki, ramiona), ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "e6a221213555",
      _type: "block",
      children: [
        {
          _key: "580d05148e8f",
          _type: "span",
          marks: [],
          text: "✔️ walczą z cellulitem i obrzękami limfatycznymi, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "9527cd978fc4",
      _type: "block",
      children: [
        {
          _key: "ea92a18c56bf",
          _type: "span",
          marks: [],
          text: "✔️ szukają sposobu na ujędrnienie i napięcie skóry, zwłaszcza po odchudzaniu lub ciąży, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "23747ba7687d",
      _type: "block",
      children: [
        {
          _key: "1966c27b908c",
          _type: "span",
          marks: [],
          text: "✔️ marzą o relaksującym zabiegu, który daje widoczne efekty, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "e4ea3fd8d11a",
      _type: "block",
      children: [
        {
          _key: "f0b5dc6711ab",
          _type: "span",
          marks: [],
          text: "✔️ cierpią na uczucie ciężkich nóg, zatrzymanie wody, lokalne zastoje limfy. Icoone działa nie tylko na powierzchni skóry – jego efekty widać i czuć głęboko w tkankach.",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "b41f2bce8cce",
      _type: "block",
      children: [
        {
          _key: "3f5d4d1538c4",
          _type: "span",
          marks: ["strong"],
          text: "Jakie efekty przynosi zabieg Icoone?",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "eaef3293a077",
      _type: "block",
      children: [
        {
          _key: "6a21dfc4da0b",
          _type: "span",
          marks: [],
          text: "Już po kilku zabiegach zauważysz: ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "c16c24887759",
      _type: "block",
      children: [
        {
          _key: "121c3a890703",
          _type: "span",
          marks: [],
          text: "✨ wyraźne wysmuklenie i poprawę konturów ciała, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "f6598127b886",
      _type: "block",
      children: [
        {
          _key: "1b834911a91b",
          _type: "span",
          marks: [],
          text: "✨ redukcję cellulitu i gładkość skóry, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "e82585642d28",
      _type: "block",
      children: [
        {
          _key: "0a36960fbdc4",
          _type: "span",
          marks: [],
          text: "✨ zmniejszenie obrzęków i uczucia ciężkości, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "778ba4c425fb",
      _type: "block",
      children: [
        {
          _key: "f8c606c42c80",
          _type: "span",
          marks: [],
          text: "✨ jędrność i elastyczność skóry, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "9d6a1b43839f",
      _type: "block",
      children: [
        {
          _key: "04f1edf87c47",
          _type: "span",
          marks: [],
          text: "✨ ogólną poprawę samopoczucia i lekkości ciała. ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "e744d191fdd1",
      _type: "block",
      children: [
        {
          _key: "8d0f02c1e0be",
          _type: "span",
          marks: [],
          text: "Dodatkowo zabieg wspiera procesy detoksykacji i regeneracji, dlatego często stosuje się go wspomagająco w terapiach odchudzających i oczyszczających organizm.",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "8e8d786b770e",
      _type: "block",
      children: [
        {
          _key: "4caa0dc062e6",
          _type: "span",
          marks: ["strong"],
          text: "Luksus, na który zasługujesz",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "8fbb9bc540d3",
      _type: "block",
      children: [
        {
          _key: "c82fd1729359",
          _type: "span",
          marks: [],
          text: "W zabiegach takich jak Icoone chodzi nie tylko o to, by dobrze wyglądać – ale by dobrze się czuć w swoim ciele, dbać o siebie z troską, uwagą i odrobiną rozpieszczenia. To luksusowy rytuał, który można dopasować do indywidualnych potrzeb i problemów estetycznych, niezależnie od wieku czy typu sylwetki. Zasługujesz na to, by Twoje ciało było zadbane, jędrne i lekkie – dlatego zapraszamy Cię do naszego gabinetu na konsultację i pierwszą sesję z Icoone. Odkryj, jak technologia przyszłości może stać się Twoim sekretem piękna!",
        },
      ],
      markDefs: [],
      style: "normal",
    },
  ],
  publishedAt: "2025-04-10T16:32:00.000Z",
  summary:
    "ICOONE to innowacyjny zabieg, który skutecznie modeluje sylwetkę, redukuje cellulit i ujędrnia skórę już od pierwszych sesji – wszystko bez bólu i bezinwazyjnie. Dzięki unikalnej technologii mikrostymulacji, skóra odzyskuje jędrność, a ciało lekkość i smukłość. To idealne rozwiązanie dla osób, które chcą szybko zobaczyć efekty, nie rezygnując z relaksu i komfortu. Zabieg ICOONE to luksusowa pielęgnacja, która działa głęboko, a jednocześnie jest przyjemna jak masaż.",
  title: "Luksusowy zabieg na ciało, na który Cię stać",
  treatment: {
    treatmentCategory: {
      categorySlug: { current: "modelowanie-sylwetki" },
    },
    treatmentSlug: {
      current: "icoone",
    },
  },
  treatmentCategory: null,
  imageData: {
    base64:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAHCAIAAAC+zks0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAA5ElEQVR4nAHZACb/AH9nWIRhS6etspabnmpnaICAgKWnp3p5eYqNksLEyQCDaFhuSjW1ur6oqaqRj46Pjo6Mh4ePjItwYlW2trYAV0Y6Xks4lIuGgn19ZWVpbV5coJWOamJccmVcycvQAHVkWy8NAKOXlMXEx6OmqKOnp2ZOQoqNj9ff5tXa3wDLvr5IKhpDKh4sIx7QwLtcUEtfTEGPkZTDx8rR1tsAy8XG9vb7a2BcIAEAw6+qzsjJwcLFo6WnyM3RztPXAMLAxdPO0Ozs7sW9vKKZm8O+v9LOztPS09TX2MvQ1GuCebud9WbLAAAAAElFTkSuQmCC",
    img: {
      src: "https://cdn.sanity.io/images/ddh0mvo4/production/c1e40df5ca0c876e6a382c8463b1860940a4cff1-600x400.webp?fit=max",
      height: 400,
      width: 600,
    },
  },
};

export const mockPostDetailsWithCategory: PostDetails = {
  altForMainImage: "Olga Noszczyk wykonująca zabieg wyszczuplający na brzuch.",
  category: {
    categorySlug: {
      current: "modelowanie-sylwetki",
    },
    title: "Modelowanie sylwetki",
  },
  mainImage: {
    _type: "image",
    asset: {
      _ref: "image-d2ef790fa8062489e383d7f509d375d452f01fe1-1364x1300-jpg",
      _type: "reference",
    },
  },
  mainImageMeta: {
    dimensions: { width: 1364, height: 1300 },
  },
  postContent: [
    {
      _key: "fa2ccfb1b1b9",
      _type: "block",
      children: [
        {
          _key: "3b9344811126",
          _type: "span",
          marks: ["strong"],
          text: "Skuteczne zabiegi wyszczuplające na lato – poczuj się lekko i pięknie!",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "024f9f6e0d7c",
      _type: "block",
      children: [
        {
          _key: "044b3411e2df",
          _type: "span",
          marks: [],
          text: "Lato zbliża się wielkimi krokami, a wraz z nim chęć odsłonięcia ciała, wskoczenia w ulubiony kostium kąpielowy i pokazania zadbanej, smukłej sylwetki. To właśnie teraz wiele kobiet – i mężczyzn! – szuka skutecznych sposobów na redukcję tkanki tłuszczowej, ujędrnienie skóry oraz walkę z uporczywym cellulitem. Dobra wiadomość? Dzisiejsza kosmetologia oferuje szereg zaawansowanych, nieinwazyjnych zabiegów, które realnie wspierają proces wyszczuplania i modelowania sylwetki. Jeśli połączysz je ze zdrową dietą i regularnym ruchem – efekty mogą Cię pozytywnie zaskoczyć!",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "4f514f505b11",
      _type: "block",
      children: [
        {
          _key: "a54e342b4c04",
          _type: "span",
          marks: ["strong"],
          text: "Zabiegi, które naprawdę działają",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "31859d7b0d0b",
      _type: "block",
      children: [
        {
          _key: "f964cf90a7c5",
          _type: "span",
          marks: [],
          text: "1. Meltivio – innowacja w redukcji tkanki tłuszczowej i cellulitu MELTIVIO to innowacyjny zabieg, który łączy moc fal elektromagnetycznych (HI-EMT) z technologią radiofrekwencji RF, zapewniając spektakularne efekty wyszczuplające, ujędrniające i regenerujące. To doskonałe rozwiązanie dla osób, które marzą o smuklejszej sylwetce, jędrnej skórze i wyraźnie zarysowanych mięśniach – bez wysiłku, bez bólu i bez rekonwalescencji. ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "dee9506f05fd",
      _type: "block",
      children: [
        {
          _key: "e77aa8636961",
          _type: "span",
          marks: [],
          text: "Zabieg działa na trzech poziomach: ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "926e765f92a3",
      _type: "block",
      children: [
        {
          _key: "1f771ed3367f",
          _type: "span",
          marks: [],
          text: "✔ spala tkankę tłuszczową, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "b71be1b81ce4",
      _type: "block",
      children: [
        {
          _key: "70fb46d310ae",
          _type: "span",
          marks: [],
          text: "✔ buduje i wzmacnia mięśnie, ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "80d79be077cf",
      _type: "block",
      children: [
        {
          _key: "e5975d2de86a",
          _type: "span",
          marks: [],
          text: "✔ napina oraz regeneruje skórę. ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "88891633e574",
      _type: "block",
      children: [
        {
          _key: "57cd36c4473c",
          _type: "span",
          marks: [],
          text: "To możliwe dzięki synergii dwóch technologii: HI-EMT (High-Intensity Electromagnetic Muscle Trainer) – wywołuje intensywne skurcze mięśni (nawet do 30 000 w jednej sesji!), które prowadzą do ich wzmacniania oraz lokalnego spalania tłuszczu. Radiofrekwencja (RF) – działa termicznie na skórę i tkankę podskórną, pobudzając produkcję kolagenu, ujędrniając skórę i poprawiając jej gęstość. ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "58715aef6641",
      _type: "block",
      children: [
        {
          _key: "e14ba1a9cb83",
          _type: "span",
          marks: [],
          text: "2. Endermomasaż – mechaniczna stymulacja tkanek Endermomasaż, znany też jako masaż podciśnieniowy, działa na głębokie warstwy skóry i tkanki tłuszczowej, poprawiając mikrokrążenie, drenaż limfatyczny oraz elastyczność skóry. Zabieg przyspiesza metabolizm komórkowy i wspomaga naturalne procesy detoksykacji organizmu. Regularne sesje pozwalają zredukować cellulit i widocznie wysmuklić sylwetkę. ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "29241a261cd5",
      _type: "block",
      children: [
        {
          _key: "a8687596cc0c",
          _type: "span",
          marks: [],
          text: "3. Icoone – technologia mikrostymulacji dla wymagających Icoone to zaawansowana technologia masażu podciśnieniowego, która dzięki specjalnym głowicom wykonuje aż do 21 600 mikrostymulacji skóry podczas jednego zabiegu. Działa niezwykle precyzyjnie, docierając nawet do trudno dostępnych miejsc, rozbijając tkankę tłuszczową i poprawiając napięcie skóry. To świetne rozwiązanie nie tylko dla osób chcących wyszczuplić ciało, ale też ujędrnić luźną skórę po odchudzaniu czy ciąży. ",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "f0ac386dfdd6",
      _type: "block",
      children: [
        {
          _key: "d14b47d83f7d",
          _type: "span",
          marks: [],
          text: "4. Lipoliza iniekcyjna – precyzyjne działanie na oporne miejsca Lipoliza iniekcyjna to zabieg polegający na wstrzyknięciu substancji aktywnej (najczęściej fosfatydylocholiny), która rozpuszcza komórki tłuszczowe, pozwalając organizmowi na ich naturalne usunięcie. Sprawdza się idealnie w przypadku miejscowych nagromadzeń tłuszczu, takich jak podbródek, fałdki na plecach, boczki czy brzuch. Zabieg jest szybki, mało inwazyjny i daje trwałe efekty w serii.",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "51a2105fc4df",
      _type: "block",
      children: [
        {
          _key: "90b11938c6b5",
          _type: "span",
          marks: ["strong"],
          text: "Zabiegi to tylko połowa sukcesu",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "df48f94540b2",
      _type: "block",
      children: [
        {
          _key: "60a32ab24372",
          _type: "span",
          marks: [],
          text: "Choć nowoczesne technologie potrafią zdziałać cuda, najlepsze efekty osiągniesz, gdy połączysz je z odpowiednim stylem życia. Zbilansowana dieta bogata w warzywa, białko, zdrowe tłuszcze i wodę to podstawa – nie tylko dla sylwetki, ale i kondycji skóry. Dodatkowo, regularna aktywność fizyczna (np. spacery, trening siłowy, joga czy pływanie) wspiera spalanie kalorii, poprawia krążenie i ułatwia utrzymanie uzyskanych efektów na dłużej.",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "bf59525c1278",
      _type: "block",
      children: [
        {
          _key: "4e9d63ca2b14",
          _type: "span",
          marks: ["strong"],
          text: "Podsumowanie",
        },
      ],
      markDefs: [],
      style: "normal",
    },
    {
      _key: "8d7a464a2574",
      _type: "block",
      children: [
        {
          _key: "27c802bb2693",
          _type: "span",
          marks: [],
          text: "Jeśli marzysz o jędrnym ciele, wyraźnie zarysowanej talii i gładkiej skórze bez cellulitu – połączenie nowoczesnych zabiegów kosmetologicznych z aktywnym trybem życia to strzał w dziesiątkę. Meltivio, Icoone, endermomasaż czy lipoliza iniekcyjna to nieinwazyjne, skuteczne metody, które dostosujemy indywidualnie do Twoich potrzeb i obszarów problematycznych. Umów się na konsultację, a wspólnie wybierzemy plan działania, który pomoże Ci czuć się świetnie w swoim ciele – nie tylko latem!",
        },
      ],
      markDefs: [],
      style: "normal",
    },
  ],
  publishedAt: "2025-03-21T19:57:00.000Z",
  summary:
    "Lato to czas, kiedy szczególnie zależy nam na lekkiej sylwetce, gładkiej skórze i pewności siebie w stroju kąpielowym. Jeśli mimo diety i aktywności fizycznej nie możesz pozbyć się uporczywego tłuszczyku czy cellulitu, nowoczesne zabiegi wyszczuplające mogą być skutecznym wsparciem. Technologie takie jak fale elektromagnetyczne, lipoliza ultradźwiękowa czy endermologia potrafią zdziałać cuda – szybko, bezboleśnie i bez okresu rekonwalescencji. Sprawdź, które z nich warto wykonać właśnie teraz, by latem czuć się lekko i pięknie!",
  title: "Jak skutecznie schudnąć na lato?",
  treatment: null,
  treatmentCategory: {
    categorySlug: {
      current: "modelowanie-sylwetki",
    },
  },
  imageData: {
    img: {
      src: "https://cdn.sanity.io/images/ddh0mvo4/production/d2ef790fa8062489e383d7f509d375d452f01fe1-1364x1300.jpg?rect=0,0,1364,1241&fit=max",
      height: 1241,
      width: 1364,
    },
    base64:
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAJCAIAAACExCpEAAAACXBIWXMAAAsTAAALEwEAmpwYAAABHElEQVR4nGNYv2rV/r27L144+/ThnYKk6IQg32dPn/7////3799///5l2L1ty4F9ex8+fbx13WITYYaySK+rF84gpM+dOH7k0IE7ly83ZyYbcDDkuho/e3gHIv3/73+Gj1+/nT5ydEFWWYaxiToDg7kc96d3r/7////k8YM7d24zPHv0aMvCxRMiI2O11fzUREpC7P/+/fX////Pn96DpPfOmLeho6PW1yJDX2d2fNie2d3//v/7DwMMq5umLC+orPAxzTbW7PLzvX14x////79/+Xjx4vmNO3Yz7O2Z3xMQX2HpUGJjsmXOpC0rFuzbsfHk8klZPmYMDAwM65onFhk7JEirdUWGXj92bEpl3ropDfevXdy4YOrapbMBjFauaJXBZwwAAAAASUVORK5CYII=",
  },
};
