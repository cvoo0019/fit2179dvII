// =============================================
//  Is Victoria Sporty? — main.js
//  Embeds all Vega-Lite charts using vegaEmbed
// =============================================

const embedOpts = {
  actions: { export: true, source: false, compiled: false, editor: false },
  renderer: "svg",
  theme: "none"
};

// --- Section 1: WHERE PEOPLE PLAY ---

// Chart 1: Full-state facility density symbol map
// Chart 2: Melbourne inset — rendered after density map so the absolute div is ready
vegaEmbed("#density_map", "density.json", embedOpts)
  .then(() => {
    vegaEmbed("#facility_type_map", "facility_type_map.json", {
      ...embedOpts,
      padding: 6
    }).catch(err => console.error("facility_type_map error:", err));
  })
  .catch(err => console.error("density_map error:", err));

// Chart 3: Top 15 suburbs by number of facilities (bar)
vegaEmbed("#suburb_bar", "suburb_bar.json", embedOpts)
  .catch(err => console.error("suburb_bar error:", err));

// Chart 4: Top 12 sports by number of facilities (bar)
vegaEmbed("#sport_facility_counts", "sport_facility_counts.json", embedOpts)
  .catch(err => console.error("sport_facility_counts error:", err));

// --- Section 2: WHAT SPORTS PEOPLE PLAY ---

// Chart 5: Top 10 sports by participation rate (bar)
vegaEmbed("#top_sports", "top_sports.json", embedOpts)
  .catch(err => console.error("top_sports error:", err));

// Chart 6: Male vs Female participation dumbbell chart
vegaEmbed("#gender_chart", "gender_chart.json", embedOpts)
  .catch(err => console.error("gender_chart error:", err));

// Chart 7: Overall gender split donut chart
vegaEmbed("#gender_donut", "gender_donut.json", embedOpts)
  .catch(err => console.error("gender_donut error:", err));

// Chart 8: Sport participation heatmap by age group
vegaEmbed("#age_chart", "age_chart.json", embedOpts)
  .catch(err => console.error("age_chart error:", err));

// Chart 9: Bubble scatter — male vs female rate per sport
vegaEmbed("#sport_scatter", "sport_scatter.json", embedOpts)
  .catch(err => console.error("sport_scatter error:", err));

// --- Section 3: AFL vs TENNIS (and age trends) ---

// Chart 10: AFL vs Tennis participation by age group (line)
vegaEmbed("#afl_tennis_age", "afl_tennis_age.json", embedOpts)
  .catch(err => console.error("afl_tennis_age error:", err));

// Chart 11: Top 5 sports participation rate across age groups (multi-line)
vegaEmbed("#multi_sport_age", "multi_sport_age.json", embedOpts)
  .catch(err => console.error("multi_sport_age error:", err));
