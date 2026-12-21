//! Framework-independent example for Chroma appearance profiles v1.
use serde::{Deserialize, Serialize};
use serde_json::Value;

macro_rules! choices {
    ($name:ident, $($choice:ident),+) => {
        #[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
        #[serde(rename_all = "kebab-case")]
        pub enum $name { $($choice),+ }
    };
}
choices!(Theme, ChromaBloom, Jade, Parchment, Ember, Monochrome, Nebula);
choices!(Mode, System, Light, Dark);
choices!(Style, Clear, Studio, Petal);
choices!(Variant, Standard, Fan);
choices!(FontProfile, Theme, Editorial, Inter, Plex);
choices!(Shape, Theme, Precise, Balanced, Soft);
choices!(Density, Compact, Standard, Roomy);

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Appearance {
    pub version: u8,
    pub theme: Theme,
    pub mode: Mode,
    pub style: Style,
    pub variant: Variant,
    pub font_profile: FontProfile,
    pub shape: Shape,
    pub density: Density,
}

impl Default for Appearance {
    fn default() -> Self {
        serde_json::from_str(include_str!("../../defaults.json")).expect("invalid bundled defaults")
    }
}

impl Appearance {
    /// Read only. Leave the stored profile untouched until the user applies a change.
    pub fn load(json: &str) -> Self {
        let mut result = Self::default();
        let Ok(v) = serde_json::from_str::<Value>(json) else { return result };
        if v["version"].as_f64() != Some(1.0) { return result; }
        macro_rules! field {
            ($id:ident, $key:literal) => {
                if let Ok(value) = serde_json::from_value(v[$key].clone()) {
                    result.$id = value;
                }
            };
        }
        field!(theme, "theme");
        field!(mode, "mode");
        field!(style, "style");
        field!(font_profile, "fontProfile");
        field!(shape, "shape");
        field!(density, "density");
        if v["theme"] == "chroma-bloom" && v["style"] == "petal" {
            field!(variant, "variant");
        }
        result
    }

    pub fn normalize(&mut self) {
        if self.theme != Theme::ChromaBloom || self.style != Style::Petal {
            self.variant = Variant::Standard;
        }
    }

    pub fn dark(&self, system_dark: bool) -> bool {
        match self.mode {
            Mode::System => system_dark,
            Mode::Light => false,
            Mode::Dark => true,
        }
    }

    pub fn export(&self) -> Result<String, serde_json::Error> {
        let mut valid = self.clone();
        valid.normalize();
        serde_json::to_string_pretty(&valid)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn theme_switch_keeps_personal_choices() {
        let mut a = Appearance { variant: Variant::Fan, density: Density::Compact, ..Default::default() };
        assert_eq!(a, Appearance::load(&a.export().unwrap()));
        a.theme = Theme::Jade;
        a.normalize();
        assert_eq!(a.variant, Variant::Standard);
        assert_eq!(a.density, Density::Compact);
        assert!(a.dark(true) && !a.dark(false));
    }

    #[test]
    fn invalid_profiles_do_not_enable_fan() {
        let a = Appearance::load(r#"{"version":1,"theme":"unknown","style":"petal","variant":"fan"}"#);
        assert_eq!(a, Appearance::default());
        assert_eq!(Appearance::load("invalid"), Appearance::default());
    }
}
