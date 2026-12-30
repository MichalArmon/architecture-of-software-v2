import { Box } from "@mui/material";

const dots = ["#FF5F57", "#FEBC2E", "#28C840"];

// הגובה של הסרגל העליון של החלון, ביחס לרוחב שלו

const barHeight = "calc(var(--width) * 0.05)";

// חלון דפדפן עם צילום של הפרויקט, וההשתקפות שלו על הרצפה.
// הרצפה מט, ולכן ההשתקפות מטושטשת: רואים בה צבע ואור ולא טקסט

function ProjectWindow({ project, isFront }) {
  const { title, image, website } = project;

  return (
    <>
      <Box
        data-frame
        sx={{
          overflow: "hidden",
          position: "relative",
          borderRadius: "var(--radius)",
          // השפה הבהירה של הלוח, כמו מתכת שתופסת אור
          border: "max(1px, var(--width) * 0.003) solid",
          borderColor: isFront ? "#FFC875" : "#8E8E96",
          boxShadow: isFront ? "0 0 40px rgba(255, 200, 117, 0.16)" : "none",
          bgcolor: "#242427",
          transition: "border-color 0.5s, box-shadow 0.5s",
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "calc(var(--width) * 0.01)",
            height: barHeight,
            px: "calc(var(--width) * 0.022)",
          }}
        >
          {dots.map((color) => (
            <Box
              key={color}
              sx={{
                width: "calc(var(--width) * 0.012)",
                aspectRatio: "1",
                borderRadius: "50%",
                bgcolor: color,
              }}
            />
          ))}

          {/* הכתובת האמיתית של האתר */}

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              textAlign: "center",
              fontSize: "calc(var(--width) * 0.018)",
              lineHeight: barHeight,
              opacity: 0.75,
            }}
          >
            {new URL(website).host}
          </Box>
        </Box>

        <Box
          component="img"
          src={image}
          alt={title}
          loading="lazy"
          sx={{
            display: "block",
            width: "100%",
            aspectRatio: "16 / 10",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </Box>

      {/* ההשתקפות: אותה תמונה הפוכה, שנעלמת ככל שמתרחקים מהחלון.
          צמוד לחלון היא חשוכה, כמו הצל שמתחת לחפץ שעומד על רצפה */}

      <Box
        sx={{
          position: "absolute",
          top: "100%",
          left: 0,
          width: "100%",
          opacity: 0.26,
          // שתי מסכות יחד: אחת מעלימה כלפי מטה, והשנייה מרככת את הצדדים
          maskImage: `linear-gradient(transparent, #000 5%, transparent 42%),
            linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)`,
          maskComposite: "intersect",
          pointerEvents: "none",
        }}
      >
        <Box
          component="img"
          src={image.replace(".webp", "-small.webp")}
          alt=""
          loading="lazy"
          sx={{
            display: "block",
            width: "100%",
            aspectRatio: "16 / 10",
            objectFit: "cover",
            objectPosition: "top",
            transform: "scaleY(-1)",
            filter: "blur(calc(var(--width) * 0.016))",
          }}
        />
      </Box>
    </>
  );
}

export { ProjectWindow };
