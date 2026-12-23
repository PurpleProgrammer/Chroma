//! Chroma v1 project -> egui 0.31 and custom Painter colours.
pub use chroma_appearance_example::{Mode, Style, Theme, Variant};
use chroma_appearance_example::Project;
use egui::{Color32, Context, CornerRadius, Stroke, Visuals};
use serde_json::Value;
use std::collections::BTreeMap;

pub struct Adapter {
    project: Project,
    raw: Value,
}

#[derive(Clone, Copy, Default)]
pub struct Options {
    pub theme: Option<Theme>,
    pub mode: Option<Mode>,
    pub system_dark: bool,
    pub reduced_motion: bool,
    pub touch: bool,
}

pub struct Skin {
    pub theme: Theme,
    pub mode: Mode,
    pub dark: bool,
    pub style: Style,
    pub variant: Variant,
    /// Values for normal and selected rows, respectively.
    pub app_colors: BTreeMap<String, [Color32; 2]>,
    pub colors: BTreeMap<String, Color32>,
    pub components: Value,
    pub heading: String,
    pub ui_font: String,
    pub radius: u8,
    pub panel_radius: u8,
    pub gap: f32,
    pub min_height: f32,
    pub feedback_seconds: f32,
}

const ROLES: &str = "canvas panel raised text muted border controlBorder primary onPrimary hover pressed selection onSelection focus success warning error secondary sliderFill";

fn color(v: &Value) -> Result<Color32, &'static str> {
    let h = v.as_str().and_then(|s| s.strip_prefix('#')).ok_or("missing colour")?;
    if !matches!(h.len(), 6 | 8) || !h.bytes().all(|b| b.is_ascii_hexdigit()) {
        return Err("expected #RRGGBB or #RRGGBBAA");
    }
    let mut bytes = [255; 4];
    for (i, slot) in bytes.iter_mut().take(h.len()/2).enumerate() {
        *slot = u8::from_str_radix(&h[i*2..i*2+2], 16).map_err(|_| "invalid colour")?;
    }
    Ok(Color32::from_rgba_unmultiplied(bytes[0],bytes[1],bytes[2],bytes[3]))
}

fn size(v: &Value) -> Result<f32, &'static str> {
    v.as_f64().filter(|n| (0.0..=10000.0).contains(n)).map(|n| n as f32).ok_or("invalid size")
}
fn font(v: &Value) -> Result<String, &'static str> {
    v.as_str().filter(|s| !s.trim().is_empty()).map(str::to_owned).ok_or("missing font")
}

impl Adapter {
    pub fn load(json: &str) -> Result<Self, &'static str> {
        let raw: Value = serde_json::from_str(json).map_err(|_| "invalid JSON")?;
        let project = Project::load(json)?;
        if raw["designTokens"]["version"] != "1.0.0" { return Err("expected design tokens 1.0.0"); }
        if raw["variant"] == "fan" && project.default.variant != Variant::Fan {
            return Err("fan requires Bloom and petal");
        }
        let adapter = Self { project, raw };
        for &theme in adapter.choices() {
            for mode in [Mode::Light, Mode::Dark] {
                adapter.resolve(Options { theme:Some(theme), mode:Some(mode), ..Default::default() })?;
            }
        }
        Ok(adapter)
    }

    pub fn choices(&self) -> &[Theme] { self.project.choices() }
    pub fn show_picker(&self) -> bool { self.choices().len() > 1 }

    pub fn resolve(&self, opts: Options) -> Result<Skin, &'static str> {
        let mut profile = self.project.resolve(opts.theme);
        if let Some(mode) = opts.mode { profile.mode = mode; }
        let dark = profile.dark(opts.system_dark);
        let t = self.project.theme_tokens(profile.theme).ok_or("unknown theme")?;
        let variant = if profile.variant == Variant::Fan {"fan"} else {"standard"};
        if t["variant"] != variant { return Err("inconsistent variant"); }
        let components = &t["components"];
        for group in ["controls","fields","navigation","feedback","collections"] {
            if !components[group].is_object() { return Err("missing component rules"); }
        }
        if profile.variant == Variant::Fan {
            let stops = components["gradient"]["stops"].as_array().ok_or("missing gradient")?;
            if stops.len()!=6 {return Err("invalid gradient");}
            for stop in stops { color(stop)?; }
        } else if components.get("gradient").is_some() { return Err("unexpected gradient"); }
        let roles = &t["roles"][if dark {"dark"} else {"light"}];
        let mut colors = BTreeMap::new();
        for role in ROLES.split_whitespace() {
            colors.insert(role.to_owned(),color(&roles[role])?);
        }
        let mut app_colors = BTreeMap::new();
        if let Some(items) = self.raw.get("appColors") {
            let id = serde_json::to_value(profile.theme).map_err(|_| "invalid theme")?;
            let key = id.as_str().ok_or("invalid theme")?;
            let rgb = |v: &Value| {
                if v.as_str().map(str::len) != Some(7) { return Err("expected #RRGGBB"); }
                color(v)
            };
            for (name, item) in items.as_object().ok_or("invalid appColors")? {
                if !name.starts_with(|c: char| c.is_ascii_alphabetic()) || name.len() > 48
                    || !name.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_')
                    || matches!(name.as_str(), "constructor" | "prototype")
                    || !matches!(item["usage"].as_str(), Some("text" | "background" | "icon" | "border"))
                    || !matches!(item["adjustment"].as_str(), Some("auto" | "manual"))
                    || item["label"].as_str().unwrap_or("").trim().is_empty()
                    || item["values"].as_object().map(|v| v.len()) != Some(self.choices().len()) {
                    return Err("invalid app colour");
                }
                rgb(&item["base"])?;
                let pair = &item["values"][key][if dark {"dark"} else {"light"}];
                app_colors.insert(name.clone(), [rgb(&pair["normal"])?, rgb(&pair["selected"])?]);
            }
        }
        let spacing = &self.raw["spacing"];
        let input = &self.raw["designTokens"]["input"][if opts.touch {"touch"} else {"pointer"}];
        let seconds = size(&self.raw["motion"]["feedbackMs"])? / 1000.0;
        Ok(Skin {
            theme:profile.theme, mode:profile.mode, dark, style:profile.style, variant:profile.variant,
            app_colors, colors, components:components.clone(), heading:font(&t["typography"]["heading"])?,
            ui_font:font(&t["typography"]["ui"])?,
            radius:size(&t["radius"]["control"])? as u8,
            panel_radius:size(&t["radius"]["panel"])? as u8,
            gap:size(&spacing["gap"])?,
            min_height:size(&spacing["control"])?.max(size(&input["target"])?),
            feedback_seconds:if opts.reduced_motion {0.0} else {seconds},
        })
    }
}

impl Skin {
    /// Apply on change, outside the widget loop. Keep existing font registrations.
    pub fn apply(&self, ctx: &Context) {
        let c = &self.colors;
        let mut v = if self.dark {Visuals::dark()} else {Visuals::light()};
        v.panel_fill = c["canvas"];
        v.window_fill = c["panel"];
        v.window_corner_radius = CornerRadius::same(self.panel_radius);
        v.extreme_bg_color = c["panel"];
        v.faint_bg_color = c["raised"];
        v.selection.bg_fill = c["selection"];
        v.selection.stroke = Stroke::new(1.0,c["onSelection"]);
        v.hyperlink_color = c["primary"];
        v.warn_fg_color = c["warning"];
        v.error_fg_color = c["error"];
        v.widgets.noninteractive.fg_stroke.color = c["text"];
        for (item, fill, text) in [
            (&mut v.widgets.inactive,"panel","text"),
            (&mut v.widgets.hovered,"hover","onSelection"),
            (&mut v.widgets.active,"pressed","onSelection"),
            (&mut v.widgets.open,"selection","onSelection"),
        ] {
            item.weak_bg_fill = c[fill];
            item.bg_fill = c[fill];
            item.fg_stroke.color = c[text];
            item.bg_stroke = Stroke::new(1.0,c["controlBorder"]);
            item.corner_radius = CornerRadius::same(self.radius);
        }
        v.widgets.hovered.bg_stroke = Stroke::new(2.0,c["focus"]);
        let mut style = (*ctx.style()).clone();
        style.visuals = v;
        style.spacing.item_spacing = egui::vec2(self.gap,self.gap);
        style.spacing.interact_size.y = self.min_height;
        style.animation_time = self.feedback_seconds;
        ctx.set_style(style);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    const SAMPLE: &str = include_str!("../../../tokens/example.json");
    #[test]
    fn allowed_modes_and_custom_colors() {
        let app = Adapter::load(SAMPLE).unwrap();
        assert!(app.show_picker());
        let jade = app.resolve(Options { theme:Some(Theme::Jade), touch:true, ..Default::default() }).unwrap();
        assert_eq!(jade.colors["sliderFill"],Color32::from_rgb(194,161,90));
        assert_eq!(jade.variant,Variant::Standard);
        assert!(jade.min_height>=48.0);
        let fallback = app.resolve(Options { theme:Some(Theme::Ember),system_dark:true,reduced_motion:true,..Default::default() }).unwrap();
        assert!(fallback.dark);
        assert_eq!(fallback.theme,Theme::ChromaBloom);
        assert_eq!(fallback.variant,Variant::Fan);
        assert_eq!(fallback.feedback_seconds,0.0);
        assert!(color(&Value::String("#ab34ff80".into())).unwrap().a()==128);
        assert!(color(&Value::String("#nothex".into())).is_err());
    }
}

#[test]
fn app_color_modes_and_states() {
    let mut raw: Value = serde_json::from_str(include_str!("../../../tokens/example.json")).unwrap();
    let pair = serde_json::json!({
        "dark":{"normal":"#FF903D","selected":"#FFAA60"},
        "light":{"normal":"#913800","selected":"#913800"}
    });
    raw["appColors"] = serde_json::json!({"changedText":{
        "label":"File","base":"#FF903D","usage":"text","adjustment":"manual",
        "values":{"jade":pair.clone(),"chroma-bloom":pair}
    }});
    let adapter = Adapter::load(&raw.to_string()).unwrap();
    let skin = adapter.resolve(Options {mode:Some(Mode::Dark), ..Default::default()}).unwrap();
    assert_eq!(skin.app_colors["changedText"][1], Color32::from_rgb(255,170,96));
    raw["appColors"]["changedText"]["values"]["jade"]["light"]["normal"] = Value::Null;
    assert!(Adapter::load(&raw.to_string()).is_err());
}
