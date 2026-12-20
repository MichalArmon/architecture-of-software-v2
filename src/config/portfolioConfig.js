// Single entry point for the two JSON files.
import preset from "../presets/pavilion-view.json" with { type: "json" };
import settings from "../presets/portfolio-settings.json" with { type: "json" };

export { preset, settings };

// The editor defines the original color. A portfolio-only override is optional.
export const ribColor =
  settings.architectureMaterials.ribs.colorOverride ?? preset.pavilion.ribColor;
