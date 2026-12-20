# Architecture of Software

## הפעלה
```bash
npm ci
npm run dev
```

- `/` — הפורטפוליו, אנימציה אוטומטית (או לחיצה על Begin).
- `/?edit=1` — עורך Leva.
- `/?galaxy=1` — תצוגת שלב הנתונים והרשת בלבד.
- `/?galaxy=1&manual=1` — סליידר לבדיקה.
- `/?time=8.75` — הקפאת הפורטפוליו בשנייה מסוימת.

מודלי האנשים נשמרים מקומית ב-`public/models/people/` (walking-man.glb ו-sitting-person.glb). הם לא נכללים במאגר.

## מקור ההגדרות

| קובץ | אחריות |
| --- | --- |
| `src/presets/pavilion-view.json` | הגיאומטריה, המבט, הצבע והתאורה ששומרים בעורך |
| `src/presets/portfolio-settings.json` | כל הגדרות הפורטפוליו: זמנים, חומרים, גריד, מצלמה, אנשים, שמש, חלקיקים ורשת |
| `src/config/portfolioConfig.js` | נקודת ייבוא אחת לשני קובצי ה-JSON |
| `src/animation/portfolioTimeline.js` | חישוב ההתקדמות של כל השלבים — ללא עותק נוסף של ההגדרות |
| `src/components/PortfolioExperience.jsx` | שעון אחד והעברת התקדמות לכל השכבות |

## זמני הפתיחה
בתוך `portfolio-settings.json`, תחת `architecture`:

- `people` — טווח היעלמות האנשים בשניות מתחילת החוויה.
- `background` — מעבר הרקע, בשניות מתחילת החוויה.
- `transformation` — טווח משותף לצלעות, לקווים ולקרקע.
- `whiteGridDuration` — מספר השניות שבהן הגריד והקווים הלבנים מוצגים. טווח תנועת מצלמת הגריד נגזר אוטומטית מכאן.
- `goldTransitionDuration` — משך גל המעבר לזהב והעלמת הגריד.
- `particlesAfterGoldStart` — טווח הופעת החלקיקים ביחס לתחילת המעבר לזהב (בשניות).
- `colorWave` — רוחב גל הצבע.
- `handoffRange`, `revealBelowRange` — טווחי התקדמות יחסיים (0–1), לא שניות.

`cameraAnimation` ו-`sunAnimation` משתמשים בזמנים מוחלטים מתחילת הפתיחה. `godRays.fadeOut` הוא טווח היעלמות עצמאי. 
`gridCameraAnimation.returnToSavedView` שומר או מבטל את החזרה למבט השמור: true שומר על התנהגות הגרסה שהועלתה למאגר; false משאיר את המבט החדש להמשך.

`timeline` מגדיר את שלב הנתונים והרשת בשניות יחסיות לסיום הפתיחה; `playbackSpeed` שולט בשעון כולו.

`architectureMaterials.ribs.colorOverride` הוא צבע נפרד לפורטפוליו. אם מסירים את הערך או מגדירים null, הצבע מגיע מהעורך. ברירת המחדל במאגר משמרת את הצבע הנוכחי בפורטפוליו.

## קבצים מרכזיים

- `components/architecture/` — הצלעות, הקרקע (משטח שהופך לגריד), אנשים ותאורה.
- `components/camera/CameraAnimation.jsx` — הקומפוננטה היחידה שמעדכנת את מצלמת הפורטפוליו בכל פריים.
- `components/galaxy/` — קווים, חלקיקים ושלב הנתונים.
- `components/network/` — רשת הנתונים.
- `geometry/` — פונקציות יצירת נתונים וגיאומטריה.
- `shaders/` — קוד GLSL.

## בדיקות
```bash
npm test
npm run lint
npm run build
```
