import { useState, type FormEvent } from "react";
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  Theme,
} from "@hashti/react";
import "@hashti/styles";

type Extraction = "auto" | "ocr";
type Settings = { title: string; author: string; extraction: Extraction };
const storageKey = "dalan.conversion-settings";
const emptySettings: Settings = { title: "", author: "", extraction: "auto" };

const copy = {
  en: {
    brand: "Dalan",
    heading: "PDF to EPUB settings",
    intro: "Set the book details and choose how Dalan should extract text.",
    title: "Book title",
    titleHint: "This appears as the title in your ebook library.",
    titleError: "Enter a book title.",
    author: "Author",
    authorHint: "Optional. Use the name as it appears on the book.",
    extraction: "Text extraction",
    extractionHint:
      "Choose OCR for scanned pages that have no selectable text.",
    auto: "Automatic",
    ocr: "OCR for all pages",
    save: "Save settings",
    saved: "Settings saved on this device.",
    unavailable:
      "Device storage is unavailable. The settings apply to this session.",
    savedHeading: "Saved settings",
    light: "Light mode",
    dark: "Dark mode",
    switchLanguage: "فارسی",
    unnamedAuthor: "No author entered",
  },
  fa: {
    brand: "دالان",
    heading: "تنظیمات تبدیل PDF به EPUB",
    intro: "مشخصات کتاب و روش استخراج متن را انتخاب کنید.",
    title: "عنوان کتاب",
    titleHint: "این عنوان در کتابخانهٔ کتاب‌خوان نمایش داده می‌شود.",
    titleError: "عنوان کتاب را وارد کنید.",
    author: "نویسنده",
    authorHint: "اختیاری. نام نویسنده را همان‌طور که در کتاب آمده وارد کنید.",
    extraction: "استخراج متن",
    extractionHint:
      "برای صفحات اسکن‌شده‌ای که متن قابل انتخاب ندارند، OCR را انتخاب کنید.",
    auto: "خودکار",
    ocr: "OCR برای همهٔ صفحات",
    save: "ذخیرهٔ تنظیمات",
    saved: "تنظیمات در این دستگاه ذخیره شد.",
    unavailable:
      "فضای ذخیره‌سازی دستگاه در دسترس نیست. تنظیمات در این نشست اعمال می‌شود.",
    savedHeading: "تنظیمات ذخیره‌شده",
    light: "حالت روشن",
    dark: "حالت تاریک",
    switchLanguage: "English",
    unnamedAuthor: "بدون نام نویسنده",
  },
};

function readSettings(): Settings | null {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (
      typeof value?.title === "string" &&
      typeof value.author === "string" &&
      (value.extraction === "auto" || value.extraction === "ocr")
    ) {
      return value;
    }
  } catch {
    return null;
  }
  return null;
}

export default function App() {
  const [locale, setLocale] = useState<"en" | "fa">("en");
  const [dark, setDark] = useState(false);
  const [saved, setSaved] = useState(readSettings);
  const [settings, setSettings] = useState(() => saved ?? emptySettings);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<"saved" | "unavailable" | null>(
    null,
  );
  const t = copy[locale];
  const titleInvalid = submitted && settings.title.trim() === "";

  function updateSettings(update: Partial<Settings>) {
    setSettings((current) => ({ ...current, ...update }));
    setFeedback(null);
  }

  function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const normalized = {
      ...settings,
      title: settings.title.trim(),
      author: settings.author.trim(),
    };
    if (!normalized.title) {
      event.currentTarget
        .querySelector<HTMLInputElement>('input[name="title"]')
        ?.focus();
      return;
    }

    setSettings(normalized);
    setSaved(normalized);
    try {
      localStorage.setItem(storageKey, JSON.stringify(normalized));
      setFeedback("saved");
    } catch {
      setFeedback("unavailable");
    }
  }

  return (
    <Theme
      theme={dark ? "dark" : "light"}
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className="conversion-app"
    >
      <style>{styles}</style>
      <header className="conversion-header">
        <span className="conversion-brand">{t.brand}</span>
        <div className="conversion-actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocale(locale === "en" ? "fa" : "en")}
          >
            <span lang={locale === "en" ? "fa" : "en"}>{t.switchLanguage}</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setDark(!dark)}>
            {dark ? t.light : t.dark}
          </Button>
        </div>
      </header>
      <main className="conversion-main" aria-labelledby="conversion-heading">
        <h1 id="conversion-heading">{t.heading}</h1>
        <p className="conversion-intro">{t.intro}</p>
        <form className="conversion-form" noValidate onSubmit={saveSettings}>
          <Field name="title" invalid={titleInvalid}>
            <FieldLabel>{t.title}</FieldLabel>
            <Input
              dir="auto"
              required
              value={settings.title}
              onChange={(event) =>
                updateSettings({ title: event.target.value })
              }
            />
            <FieldDescription>{t.titleHint}</FieldDescription>
            <FieldError>{t.titleError}</FieldError>
          </Field>
          <Field name="author">
            <FieldLabel>{t.author}</FieldLabel>
            <Input
              dir="auto"
              value={settings.author}
              onChange={(event) =>
                updateSettings({ author: event.target.value })
              }
            />
            <FieldDescription>{t.authorHint}</FieldDescription>
          </Field>
          <div className="conversion-extraction">
            <Select<Extraction, false>
              name="extraction"
              value={settings.extraction}
              onValueChange={(extraction) => {
                if (extraction === "auto" || extraction === "ocr") {
                  updateSettings({ extraction });
                }
              }}
            >
              <SelectLabel>{t.extraction}</SelectLabel>
              <SelectTrigger aria-describedby="extraction-hint">
                <SelectValue>{t[settings.extraction]}</SelectValue>
                <span aria-hidden="true">⌄</span>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">{t.auto}</SelectItem>
                <SelectItem value="ocr">{t.ocr}</SelectItem>
              </SelectContent>
            </Select>
            <p className="hashti-field__description" id="extraction-hint">
              {t.extractionHint}
            </p>
          </div>
          <div className="conversion-actions">
            <Button type="submit">{t.save}</Button>
            <span role="status">{feedback && t[feedback]}</span>
          </div>
        </form>

        {saved && (
          <section className="conversion-saved" aria-labelledby="saved-heading">
            <h2 id="saved-heading">{t.savedHeading}</h2>
            <dl>
              <dt>{t.title}</dt>
              <dd>
                <bdi>{saved.title}</bdi>
              </dd>
              <dt>{t.author}</dt>
              <dd>
                <bdi>{saved.author || t.unnamedAuthor}</bdi>
              </dd>
              <dt>{t.extraction}</dt>
              <dd>{t[saved.extraction]}</dd>
            </dl>
          </section>
        )}
      </main>
    </Theme>
  );
}

export { App };

const styles = `
  body { margin: 0; }
  .conversion-app {
    min-block-size: 100vh;
    background: var(--hashti-background);
    color: var(--hashti-text-primary);
    font-family: system-ui, sans-serif;
  }
  .conversion-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: .8rem clamp(1rem, 5vw, 3rem);
    border-block-end: 1px solid var(--hashti-border-subtle-00);
  }
  .conversion-brand { font-size: 1.25rem; font-weight: 700; }
  .conversion-main {
    max-inline-size: 32rem;
    margin-inline: auto;
    padding: clamp(2rem, 8vw, 5rem) 1rem 3rem;
  }
  .conversion-main h1 {
    margin: 0;
    font-size: clamp(1.75rem, 6vw, 2.5rem);
    letter-spacing: -.025em;
    line-height: 1.2;
  }
  .conversion-main:lang(fa) h1 { letter-spacing: normal; }
  .conversion-intro { margin-block: .75rem 1.75rem; color: var(--hashti-text-secondary); }
  .conversion-form { display: grid; gap: 1.35rem; }
  .conversion-extraction { display: grid; gap: .375rem; }
  .conversion-extraction > p { margin: 0; }
  .conversion-actions { display: flex; gap: .75rem; align-items: center; flex-wrap: wrap; }
  .conversion-actions [role="status"] { color: var(--hashti-text-secondary); font-size: .875rem; }
  .conversion-saved {
    margin-block-start: 2rem;
    background: var(--hashti-layer-01);
    padding: 1rem;
    border-radius: .5rem;
  }
  .conversion-saved h2 { margin: 0 0 .75rem; font-size: 1rem; }
  .conversion-saved dl { display: grid; grid-template-columns: auto 1fr; gap: .5rem 1rem; margin: 0; }
  .conversion-saved dt { color: var(--hashti-text-secondary); }
  .conversion-saved dd { margin: 0; overflow-wrap: anywhere; }
`;
