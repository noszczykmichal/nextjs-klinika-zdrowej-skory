import validator from "validator";

import { FormValues } from "@/types/types";

import {
  SocialIcon,
  HeroArticleData,
  FormFieldConfig,
  NavConfigItem,
} from "@/types/types";

export const navConfig: NavConfigItem[] = [
  { id: "o-nas", label: "O Nas", href: "/o-nas" },
  {
    id: "zabiegi",
    label: "Zabiegi",
    href: "/zabiegi",
    resourceType: "treatment",
  },
  {
    id: "szkolenia",
    label: "Szkolenia",
    href: "/szkolenia",
    resourceType: "training",
  },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "kontakt", label: "Kontakt", href: "#contact" },
];

export const socialIconsConfig: SocialIcon[] = [
  {
    name: "facebook",
    href: "https://www.facebook.com/OlgaNoszczykKosmetologia",
    className: "var(--white-100)",
  },
  {
    name: "instagram",
    href: "https://www.instagram.com/olganoszczyk.kosmetologia",
    className: "var(--white-100)",
  },
  {
    name: "booksy",
    href: "https://booksy.com/pl-pl/13989_olga-noszczyk-kosmetologia-estetyczna-i-regeneracyjna_medycyna-estetyczna_3_warszawa#ba_s=seo",
    className: "h-[30px] w-[30px] fill-[var(--white-100)]",
  },
];

export const homePageArticleContent: HeroArticleData[] = [
  {
    id: 1,
    paragraphContent:
      "Witaj w przestrzeni, w której nowoczesna kosmetologia spotyka się z nauką, zaawansowaną technologią oraz holistycznym podejściem do zdrowia i długowieczności skóry. Mój gabinet kosmetologiczny w Warszawie powstał z myślą o osobach, które cenią profesjonalizm, indywidualne podejście, bezpieczeństwo oraz świadomą troskę o swoją skórę.",
  },
  {
    id: 2,
    paragraphContent:
      "Fundamentem mojej pracy jest profesjonalna diagnostyka kosmetologiczna z wykorzystaniem nowoczesnego urządzenia Skin Vision, pozwalająca na dokładniejszą analizę kondycji skóry, poznanie jej indywidualnych potrzeb oraz świadome planowanie spersonalizowanych terapii.",
  },
  {
    id: 3,
    paragraphContent:
      "Specjalizuję się w kosmetologii estetycznej i regeneracyjnej, zaawansowanych technologiach Hi-Tech oraz koncepcji Skin Longevity. Łączę aktualną wiedzę naukową z wieloletnim doświadczeniem gabinetowym, nieustannie rozwijając ofertę o innowacyjne technologie i starannie wyselekcjonowane marki kosmetologiczne. W mojej filozofii pracy szczególne miejsce zajmują regeneracja komórkowa, poprawa jakości i struktury skóry, profilaktyka przedwczesnego starzenia oraz kompleksowe terapie łączone. Jako kosmetolog i dietetyk kliniczny uwzględniam również znaczenie odżywiania, metabolizmu i stylu życia w utrzymaniu zdrowej skóry.",
  },
  {
    id: 4,
    paragraphContent:
      "Moja działalność to także profesjonalna edukacja. W ramach Mazowieckiego Centrum Szkoleniowego prowadzę autorskie szkolenia specjalistyczne oraz sześciomiesięczną Akademię Kosmetologii Estetycznej, Regeneracyjnej i Hi-Tech.",
  },
  {
    id: 5,
    paragraphContent:
      "Nie wierzę w uniwersalne schematy. Wierzę w precyzyjną diagnostykę, siłę nauki, świadomą regenerację i indywidualne podejście do każdej skóry.",
    bold: true,
  },
  {
    id: 6,
    paragraphContent: "Zapraszam Cię do mojego świata świadomej kosmetologii.",
  },
  {
    id: 7,
    paragraphContent: "Olga Noszczyk",
    padding: false,
  },
  {
    id: 16,
    paragraphContent: "Science of Beauty. Art of Longevity",
    bold: true,
  },
];

export const aboutUsArticleContent: HeroArticleData[] = [
  {
    id: 1,
    paragraphContent:
      "Olga Noszczyk to doświadczona kosmetolog i szkoleniowiec. W Warszawie prowadzi gabinet kosmetologii estetycznej i regeneracyjnej, jest też założycielką Mazowieckiego Centrum Szkoleniowego. Specjalizuje się w kosmetologii holistycznej i hi-tech, łącząc wiedzę medyczną z nowoczesną technologią oraz indywidualnym podejściem do każdej osoby.",
  },
  {
    id: 2,
    paragraphContent:
      "W swojej pracy skupia się na kompleksowej pielęgnacji skóry twarzy i ciała, zdrowym modelowaniu sylwetki oraz profilaktyce anti-aging. Jej pacjenci cenią ją za skuteczność, profesjonalizm i naturalne efekty terapii.",
  },
  {
    id: 3,
    paragraphContent:
      "Jako edukatorka prowadzi autorskie kursy i szkolenia, wspierając rozwój specjalistów z branży beauty i kosmetologii. W Mazowieckim Centrum Szkoleniowym przekazuje wiedzę praktyczną i merytoryczną z zakresu kosmetologii, medycyny estetycznej, stylizacji rzęs i brwi oraz nowoczesnych technologii zabiegowych.",
  },
  {
    id: 4,
    paragraphContent:
      "Olga Noszczyk łączy pasję do piękna z wysokimi standardami pracy, stawiając na jakość, bezpieczeństwo i rozwój – zarówno w pracy z klientami, jak i w edukacji profesjonalistów.",
  },
];

const fieldRegistry: FormFieldConfig[] = [
  {
    type: "text",
    name: "full_name",
    label: "Imię i Nazwisko",
    validator: (v: unknown) => {
      const val = typeof v === "string" ? v.trim() : "";
      return validator.isEmpty(val, { ignore_whitespace: true }) ||
        !validator.isLength(val, { min: 4 })
        ? "To pole jest wymagane"
        : undefined;
    },
  },
  {
    component: "textarea",
    name: "message",
    label: "Wiadomość",
    validator: (v: unknown) => {
      const val = typeof v === "string" ? v.trim() : "";
      return validator.isEmpty(val) || !validator.isLength(val, { min: 4 })
        ? "Proszę wpisać wiadomość"
        : undefined;
    },
  },
  {
    type: "text",
    name: "name",
    label: "Imię",
    validator: (v: unknown) => {
      const val = typeof v === "string" ? v.trim() : "";

      return validator.isEmpty(val) || !validator.isLength(val, { min: 3 })
        ? "To pole jest wymagane"
        : undefined;
    },
  },
  {
    type: "text",
    name: "surname",
    label: "Nazwisko",
    validator: (v: unknown) => {
      const val = typeof v === "string" ? v.trim() : "";

      return validator.isEmpty(val) || !validator.isLength(val, { min: 3 })
        ? "To pole jest wymagane"
        : undefined;
    },
  },
  {
    type: "email",
    name: "email",
    label: "Email",
    validator: (v: unknown) => {
      const val = typeof v === "string" ? v.trim() : "";
      if (validator.isEmpty(val)) {
        return "To pole jest wymagane";
      }

      if (!validator.isEmail(val)) {
        return "Proszę wprowadzić poprawny email";
      }
      return undefined;
    },
  },
  {
    type: "tel",
    name: "tel",
    label: "Telefon",
    validator: (v: unknown) => {
      const val = typeof v === "string" ? v.trim() : "";

      if (validator.isEmpty(val)) {
        return "To pole jest wymagane";
      }
      // 9 digits, plus room for a country code of up to 3 digits (e.g. +380).
      if (!/^\+?\d{9,12}$/.test(val)) {
        return "Podaj od 9 do 12 cyfr bez spacji, np. 123456789 lub +48123456789";
      }
      return undefined;
    },
  },
  {
    component: "select",
    name: "selected_training",
    label: "Wybierz interesujące Cię szkolenie",
    validator: (v: unknown) => {
      const val = typeof v === "string" ? v.trim() : "";
      return validator.isEmpty(val, { ignore_whitespace: true })
        ? "To pole jest wymagane"
        : undefined;
    },
  },
  {
    type: "checkbox",
    name: "privacy_policy",
    label: "Zapoznałem/am się z",
    validator: (v: unknown) =>
      v !== true ? "To pole jest wymagane" : undefined,
    wrapperClassName: "md:col-span-2",
  },
];

function filterFormFields(arrayOfFields: Array<keyof FormValues>) {
  return arrayOfFields.map((requestedField) => {
    const foundField = fieldRegistry.find(
      (field) => field.name === requestedField,
    );

    if (!foundField) {
      throw new Error(`Field ${requestedField} not found in registry!`);
    }

    return foundField;
  });
}

export const contactFormConfig: FormFieldConfig[] = filterFormFields([
  "full_name",
  "email",
  "tel",
  "message",
]);

export const enrollmentFormConfig: FormFieldConfig[] = filterFormFields([
  "name",
  "surname",
  "email",
  "tel",
  "selected_training",
  "privacy_policy",
]);
