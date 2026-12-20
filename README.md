# Architecture of Software

פורטפוליו תלת-ממדי של מיכל ערמון. פביליון פרמטרי הופך בהדרגה לקווים, לחלקיקים ולרשת נתונים:
**Space → Geometry → Data → Systems**.

בנוי ב-React, Vite, Three.js ו-React Three Fiber.

## הפעלה

```bash
npm ci
npm run dev
```

| כתובת | מה רואים |
| --- | --- |
| `/` | הפורטפוליו: ארבע גלילות, ואחריהן הפרויקטים |
| `/?edit=1` | עורך הפביליון (Leva) |
| `/?time=8.4` | פריים קפוא בשנייה מסוימת, לבדיקה |
| `/?galaxy=1` | רק שלבי הגלקסיה והרשת |
| `/?galaxy=1&manual=1` | אותם שלבים עם סליידר |

## איך הכול מתחבר

```
pavilion-view.json ──→ createPavilionRibs ──→ ribs ───────────┐
                                                              ↓
galaxy-settings.json ──→ portfolioTimeline ──→ PortfolioExperience ──→ כל השכבות
                         (מתי כל שלב קורה)      (השעון היחיד)          (מציירות)
```

1. `PortfolioExperience.jsx` מקדם שעון אחד בכל פריים. כל גלילה מריצה אותו עד התחנה הבאה (`scrollStory.js`).
2. הוא שואל את `portfolioTimeline.js` כמה כל שלב התקדם, ומקבל מספרים בין 0 ל-1.
3. הוא שומר אותם ב-refs (למשל `introRef`), וכל שכבה קוראת משם את המספר שלה.

לכן אין שעון נפרד בשום קומפוננטה.

## סדר קריאה מומלץ

כל הנתיבים הם בתוך `src/`.

**1. הבסיס**

| קובץ | תפקיד |
| --- | --- |
| `App.jsx` | בחירה בין הפורטפוליו, העורך ותצוגות הבדיקה |
| `components/PortfolioPage.jsx` | מבנה הדף: הסיפור ומתחתיו הפרויקטים |
| `components/PortfolioScene.jsx` | ה-Canvas והמצלמה ההתחלתית |
| `animation/portfolioTimeline.js` | חישוב הזמנים וההתקדמות של כל שלב |
| `animation/scrollStory.js` | הקשר בין הגלילה לשעון |
| `animation/useStepScroll.js` | כל תנועת גלגלת מעבירה תחנה אחת |
| `components/PortfolioExperience.jsx` | השעון המרכזי וסדר השכבות |
| `components/camera/CameraAnimation.jsx` | תנועת המצלמה |

**2. השלב האדריכלי**: `components/architecture/`

| קובץ | תפקיד | קבצים שעוזרים לו |
| --- | --- | --- |
| `SolidRibLayer.jsx` | הצלעות המלאות וההצטמצמות שלהן לקווים | `geometry/createThinRibGeometry.js`, `geometry/createStudioEnvironment.js` |
| `Ground.jsx` | הקרקע שהופכת לגריד | `geometry/createGroundGrid.js`, `shaders/groundGridShader.js` |
| `People.jsx` | האנשים וההתמוססות שלהם | `shaders/peopleDissolveShader.js` |
| `NightSky.jsx` | המעבר מיום ללילה | `shaders/nightFrontShaders.js` |
| `ArchitectureLighting.jsx` | השמש והצללים | |
| `ArchitectureGodRays.jsx` | קרני אור, כבויות כרגע ב-JSON | `geometry/getSunPosition.js` |

**3. מקווים לגלקסיה**: `components/galaxy/`

| קובץ | תפקיד |
| --- | --- |
| `PavilionGalaxyInitial.jsx` | חיבור הצלעות, הקווים והחלקיקים |
| `StoryLines.jsx` | 18 הקווים שמלווים את כל הסיפור: גריד ← צלעות ← גלקסיה ← חיבורי הרשת |
| `LineLayer.jsx` | הקווים העדינים שבין הצלעות |
| `ParticleLayer.jsx` | הופעת החלקיקים |
| `PavilionGalaxyFinal.jsx` | הגלקסיה הנעה, והחיבור שלה לרשת |

`geometry/createStoryLines.js` קובע איפה כל קו עובר בכל שלב, ו-`geometry/createNetworkTrails.js` בונה לכל קו מסלול בין הנודים.

`animation/goldWave.js` מחשב את גל הזהב, המשותף לקווים ולגריד.

**4. הרשת**: `components/network/`, החל מ-`PavilionNetwork.jsx`.

**5. מה שמעל ומתחת לסצנה**: `components/ui/StoryOverlay.jsx` (הטקסטים והרמז לגלילה), `components/projects/ProjectNodes.jsx` (הכדורים ברשת שמקשרים לפרויקטים), `components/projects/ProjectsSection.jsx` (הפרויקטים).

## מה יש בכל תיקייה

| תיקייה | מה בפנים |
| --- | --- |
| `presets/` | ההגדרות, בקובצי JSON |
| `animation/` | זמנים והתקדמות |
| `components/` | מה שמופיע על המסך |
| `geometry/` | חישוב נקודות וצורות |
| `shaders/` | קוד שרץ על כרטיס המסך (GLSL) |

## איפה משנים הגדרות

**`presets/pavilion-view.json`**: צורת הפביליון, המבט השמור והתאורה. הערכים מגיעים מהעורך.
המבט השמור קובע גם את מיקום הגלקסיה והרשת, ולכן שינוי שלו ישפיע גם עליהן.

**`presets/projects.json`**: הפרויקטים: טקסטים, קישורים ותמונות (התמונות ב-`public/images/projects/`).

**`presets/galaxy-settings.json`**: כל השאר.

| מה רוצים לשנות | איפה ב-JSON |
| --- | --- |
| משך כל שלב, בשניות | `architectureToGalaxy.durations` |
| מהירות של כל אחת מהגלילות, ומהירות החזרה אחורה | `scroll` |
| צבעי הרקע והלילה | `architectureToGalaxy.background` |
| גל הזהב | `architectureToGalaxy.goldWave` |
| הטקסטים | `storyText` |
| מבטי המצלמה: הפתיחה והקווים | `cameraViews` |
| עובי הקווים, ההילה והצבעים | `storyLines` |
| האנשים וההתמוססות | `people`, `peopleWave` |
| חומרי הצלעות והקרקע | `architectureMaterials` |
| השמש והצללים | `sunAnimation`, `shadows` |
| הגריד | `groundGrid` |
| זמני הגלקסיה והרשת | `timeline` (נספר מתחילת הגלקסיה) |

כל שלב אדריכלי מתחיל ביחס לקודם. אם מאריכים אחד, הבאים זזים אחריו לבד.

## בדיקות

```bash
npm run build
npm run lint
```

אין כרגע בדיקות אוטומטיות. בודקים מראה בעזרת `/?time=`.

## מוסכמות

- יעד של עד 200 שורות לקובץ. `ParametricPavilion.jsx` (העורך) חורג מזה בכוונה.
- הסברים בעברית; שמות, קוד וטקסט באתר באנגלית.
