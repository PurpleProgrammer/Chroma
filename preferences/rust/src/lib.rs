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
choices!(Theme, Aurum, Bordeaux, Byzanz, ChromaBloom, Helios, Jade, Monochrome, Orbis, Parchment, Ember, Nebula);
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

/// A project export is separate from the user's mutable appearance settings.
#[derive(Debug)]
pub struct Project {
    pub default: Appearance,
    allowed: Vec<Theme>,
    tokens: Value,
}

impl Project {
    pub fn load(json: &str) -> Result<Self, &'static str> {
        let root: Value = serde_json::from_str(json).map_err(|_| "invalid JSON")?;
        let mut default: Appearance = serde_json::from_value(root.clone()).map_err(|_| "invalid profile")?;
        if default.version != 1 { return Err("unsupported profile version"); }
        default.normalize();
        let allowed: Vec<Theme> = serde_json::from_value(root["allowedThemes"].clone())
            .map_err(|_| "invalid allowedThemes")?;
        let tokens = &root["themeTokens"];
        if !allowed.contains(&default.theme)
            || tokens.as_object().map(|m| m.len()) != Some(allowed.len())
            || root["showThemePicker"].as_bool() != Some(allowed.len() > 1) {
            return Err("inconsistent project configuration");
        }
        for (i, theme) in allowed.iter().enumerate() {
            let key = serde_json::to_value(theme).map_err(|_| "unknown theme")?;
            let key = key.as_str().ok_or("invalid theme key")?;
            if allowed[..i].contains(theme) || !tokens[key].is_object() {
                return Err("duplicate theme or missing tokens");
            }
        }
        Ok(Self { default, allowed, tokens: tokens.clone() })
    }

    pub fn choices(&self) -> &[Theme] { &self.allowed }

    pub fn theme_tokens(&self, theme: Theme) -> Option<&Value> {
        if !self.allowed.contains(&theme) { return None; }
        let key = serde_json::to_value(theme).ok()?;
        self.tokens.get(key.as_str()?)
    }

    pub fn resolve(&self, saved: Option<Theme>) -> Appearance {
        let mut result = self.default.clone();
        if let Some(theme) = saved.filter(|t| self.allowed.contains(t)) {
            result.theme = theme;
        }
        result.normalize();
        result
    }
}

#[test]
fn app_restricts_themes_to_the_export() {
    let mut json = serde_json::to_value(Appearance::default()).unwrap();
    json["theme"] = serde_json::json!("jade");
    json["allowedThemes"] = serde_json::json!(["jade"]);
    json["themeTokens"] = serde_json::json!({"jade":{}});
    json["showThemePicker"] = serde_json::json!(false);
    let app = Project::load(&json.to_string()).unwrap();
    assert_eq!(app.resolve(Some(Theme::Ember)).theme, Theme::Jade);
    assert!(app.theme_tokens(Theme::Ember).is_none());
}

#[test]
fn theme_identifiers_round_trip_including_archived_projects() {
    for id in ["aurum", "bordeaux", "byzanz", "chroma-bloom", "helios", "jade",
               "monochrome", "orbis", "parchment", "ember", "nebula"] {
        let theme: Theme = serde_json::from_value(serde_json::json!(id)).unwrap();
        assert_eq!(serde_json::to_value(theme).unwrap(), serde_json::json!(id));
    }
}
