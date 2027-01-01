const gold = "#FFC875";

// העיצוב המשותף לכפתורי WhatsApp ו-LinkedIn

const contactButtonStyle = {
  px: 4,
  py: 1.5,
  border: `1.5px solid ${gold}`,
  borderRadius: "30px",
  color: gold,
  fontSize: 16,
  fontWeight: 700,
  textTransform: "none",
  "& .MuiButton-startIcon > svg": { fontSize: 24 },
  "&:hover": { bgcolor: gold, color: "#08080A" },
};

export { contactButtonStyle };
