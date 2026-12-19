# Architecture of Software — Modular portfolio

זו אותה האנימציה שאושרה בגרסת הקובץ היחיד. הפיצול מפריד בין אחריויות, לא בין גרסאות של הצלעות.

## הפעלה
פתחי את התיקייה שחילצת מה-ZIP ב-VS Code:
```bash
npm ci
npm run dev
```

- `/` — הפורטפוליו, אנימציה אוטומטית (או לחיצה על Begin).
- `/?edit=1` — עורך Leva המקורי.
- `/?galaxy=1` — רק הגלקסיות והרשת.
- `/?galaxy=1&manual=1` — סליידר פנימי לבדיקה.
- `/?time=6.8` — הקפאת הפורטפוליו בשנייה מסוימת לבדיקה.

## סדר מומלץ לקריאת הקוד

| קובץ | תפקיד |
| --- | --- |
| `src/App.jsx` | בחירה בין העורך לפורטפוליו |
| `src/components/PortfolioScene.jsx` | Canvas, מצלמה, תאורה וכפתור Begin |
| `src/components/PortfolioExperience.jsx` | השעון היחיד, עדכון הפריים ותיאום כל השלבים |
| `src/animation/portfolioTimeline.js` | חישוב ההתקדמות של המעברים מתוך ה-JSON |
| `src/components/architecture/Ground.jsx` | הקרקע והצללים נעלמים לפני שינוי הגיאומטריה |
| `src/components/architecture/People.jsx` | דמויות האנשים |
| `src/components/architecture/SolidRibLayer.jsx` | הצלעות המלאות וההצטמצמות שלהן |
| `src/components/galaxy/PavilionGalaxyInitial.jsx` | חיבור הצלעות, הקווים והחלקיקים |
| `src/components/galaxy/LineLayer.jsx` | אותן שכבות קווים משתנות מלבן לזהוב |
| `src/components/galaxy/ParticleLayer.jsx` | הופעה הדרגתית של אבק הגלקסיה |
| `src/components/galaxy/PavilionGalaxyFinal.jsx` | הגלקסיה השנייה |
| `src/components/network/PavilionNetwork.jsx` | רשת הנתונים |

`geometry/` מכיל פונקציות יצירת נתונים וגיאומטריה בלבד. `shaders/` מכיל את קוד ה-GLSL המקורי. `components/network/` מכיל את שכבות הרינדור של הרשת. אין שינוי בקוד השיידרים, בגיאומטריה, במיקומי הקווים או בלוגיקת האנימציה.

## איפה משנים את ההגדרות?
- `src/presets/pavilion-view.json`: הגיאומטריה, המצלמה והתאורה ההתחלתית.
- `src/presets/galaxy-settings.json`: צבעים, חלקיקים, זמני המעברים ומהירות האנימציה.
- `architectureToGalaxy`: הזמנים בשניות מתחילת הפורטפוליו.
- `timeline`: הזמנים בשניות מסיום הפתיחה האדריכלית.

שני קובצי ה-JSON זהים לגרסה המאושרת. בקרת Leva המקורית נשארה ללא שינוי, כולל ParametricPavilion (החריג למגבלת 200 השורות משום שביקשת לא לגעת בו).

כל הגדרות האנימציה נשמרו. אין צורך לשנות ידנית את הסליידר כדי שהפורטפוליו יתחיל.
