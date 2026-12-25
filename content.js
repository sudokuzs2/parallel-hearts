// TOÀN BỘ NỘI DUNG WEB NẰM Ở ĐÂY.
// Chỉ sửa phần chữ trong "...", giữ nguyên dấu phẩy và ngoặc.
window.CONTENT = {
  brand: ["Parallel", "Hearts"],
  tagline: "Where love is passionate, desire is irresistible, and every heartbeat tells a story.",
  channelUrl: "https://www.youtube.com/@ParallelHearts8699",
  patreonUrl: "https://www.patreon.com/c/ParallelHearts8699",

  // THÊM TẬP MỚI: chép một dòng { ep: ..., id: ..., time: ... } rồi sửa.
  // id là 11 ký tự sau "watch?v=" trong link YouTube.
  // Tập đứng CUỐI danh sách là tập mới nhất và được dùng làm ảnh bìa của series.
  // Series đứng ĐẦU danh sách sẽ mở khi bấm nút "Watch the latest".
  series: [
    {
      key: "swallow",
      title: "Swallow Me Whole",
      episodes: [
        { ep: "EP 1A", id: "-Mmj4Hgdx3s", time: "11:28" },
        { ep: "EP 1B", id: "d5S00B3iE6A", time: "10:03" },
        { ep: "EP 2A", id: "95-j2wxeZ_0", time: "8:52" }
      ]
    },
    {
      key: "stepmother",
      title: "In Love with My Best Friend's Stepmother",
      episodes: [
        { ep: "EP 1A", id: "4V_QBokpo0E", time: "9:11" },
        { ep: "EP 1B", id: "LrkzlFr3HIU", time: "11:36" },
        { ep: "EP 2A", id: "I4WnlWQt6dY", time: "9:45" }
      ]
    },
    {
      key: "onenight",
      title: "One Night Her Rules",
      episodes: [
        { ep: "EP 1A", id: "IOQKw-_5LdA", time: "8:11" },
        { ep: "EP 2A", id: "cySKupbGbk8", time: "9:29" },
        { ep: "EP 2B", id: "E5wlVxUq5G8", time: "11:30" },
        { ep: "Full episode", id: "Wjz1o7RL5S4", time: "37:05" }
      ]
    },
    {
      key: "plusone",
      title: "Plus One, Signed",
      episodes: [
        { ep: "EP 1A", id: "D3WNlBZ-ZbM", time: "8:22" }
      ]
    }
  ],

  // Khách chọn tâm trạng, web gợi ý phim. series = key ở trên, ep = tên tập.
  moodTitle: "What are you craving tonight?",
  moods: [
    { label: "Something forbidden", line: "She's the one woman you were never supposed to want.", series: "stepmother", ep: "EP 1A" },
    { label: "To be consumed", line: "Don't start this one if you plan on staying calm.", series: "swallow", ep: "EP 1A" },
    { label: "One long night", line: "37 minutes, no interruptions. Dim the lights.", series: "onenight", ep: "Full episode" },
    { label: "A first encounter", line: "One episode in. Be there from the beginning.", series: "plusone", ep: "EP 1A" }
  ],

  // NHÂN VẬT. photo = tên file ảnh, KHÔNG ghi đuôi (.jpg, .png, .webp đều được).
  // Ví dụ photo: "sadie" thì đưa file sadie.jpg lên GitHub, cùng chỗ với index.html.
  // Chưa có ảnh thì nhân vật tự ẩn. Ảnh dọc tỉ lệ 2:3 là đẹp nhất.
  castTitle: "The women",
  cast: [
    { series: "swallow", people: [
      { name: "Sadie Laurent", photo: "sadie", line: "She brought a birthday cake. Her fiancé was in someone else's arms." },
      { name: "Ashton Veyne", photo: "ashton", line: "Powerful, guarded, and the only one Sadie calls." }
    ] },
    { series: "stepmother", people: [
      { name: "Paige", photo: "paige", line: "Her ex's debts just became her problem." },
      { name: "Vanessa", photo: "vanessa", line: "Cool, powerful, and she runs the place." }
    ] },
    { series: "onenight", people: [
      { name: "Nadia Wrenford", photo: "nadia", line: "" },
      { name: "Sabine Avelin", photo: "sabine", line: "" }
    ] },
    { series: "plusone", people: [
      { name: "Daniela \"Dani\" Reyes", photo: "dani", line: "" },
      { name: "Hanna Hollis", photo: "hanna", line: "" }
    ] }
  ],

  seriesTitle: "The love stories",
  endTitle: "Stay close.",
  endLine: "Subscribe to catch the next episode, or support the stories on Patreon.",
  footer: "Parallel Hearts. AI-made girls' love drama."
};
