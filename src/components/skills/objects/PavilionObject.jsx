import { Box } from "@mui/material";

// תלת-ממד: הפביליון של האתר, מצולם מהגיאומטריה האמיתית שלו.
// שתי תמונות זו על זו: הצלעות, והרשת שנבנית מתוכן משמאל לימין

const imageStyle = { display: "block", width: "100%", aspectRatio: "400 / 340" };

function PavilionObject({ isOpen }) {
  return (
    <Box sx={{ position: "relative" }}>
      <Box component="img" src="/images/skills/pavilion.webp" alt="" loading="lazy" sx={imageStyle} />

      <Box
        component="img"
        src="/images/skills/pavilion-network.webp"
        alt=""
        loading="lazy"
        sx={{
          ...imageStyle,
          position: "absolute",
          inset: 0,
          // המסכה רחבה פי שלושה מהתמונה. כשהיא זזה, הרשת נחשפת
          maskImage: "linear-gradient(to right, #000 45%, transparent 60%)",
          maskSize: "300% 100%",
          maskPosition: isOpen ? "0% 0" : "75% 0",
          transition: isOpen ? "mask-position 2.6s ease-out 0.3s" : "none",
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        }}
      />
    </Box>
  );
}

export { PavilionObject };
