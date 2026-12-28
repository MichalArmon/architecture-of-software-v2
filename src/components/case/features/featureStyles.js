// עיצוב שמשותף להדגמות: תמונה שממלאת את הכרטיס, וכפתור בלי העיצוב של הדפדפן

const cover = {
  position: "absolute",
  inset: 0,
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const plainButton = {
  p: 0,
  border: 0,
  bgcolor: "transparent",
  color: "#FFFFFF",
  font: "inherit",
  cursor: "pointer",
  "&:focus-visible": { outline: "2px solid var(--accent)", outlineOffset: "-2px" },
};

export { cover, plainButton };
