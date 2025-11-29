export default async function handler(req, res) {
  try {
    const { id, mode } = req.query;

    // 🔥 Your offer mapping
    const offers = {
      "go-car-quote-auto-insurance":
"https://adswinleads.o18.link/c?o=21843210&m=21935&a=721565&aff_click_id={replace_it}&sub_aff_id={replace_it}",
"super-auto-budget":
"https://adswinleads.o18.link/c?o=21812552&m=21935&a=721565&aff_click_id={replace_it}&sub_aff_id={replace_it}"
"auto-quote-hub": 
"https://adswinleads.o18.link/c?o=21852507&m=21935&a=721565&aff_click_id={replace_it}&sub_aff_id={replace_it}"

    };

    // If ID missing or not found
    if (!id || !offers[id]) {
      return res.status(400).send("Invalid offer ID");
    }

    // Final URL + pass-through UTMs
    const target = new URL(offers[id]);
    const keep = [
      "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
      "fbclid", "gclid", "msclkid", "campaign_id", "adset_id", "ad_id",
      "src", "aff_click_id", "sub_aff_id"
    ];

    keep.forEach(k => {
      if (req.query[k]) target.searchParams.set(k, req.query[k]);
    });

    // HTML mode preview
    if (mode === "html") {
      return res.status(200).send(`
        <html>
        <head><meta http-equiv="refresh" content="0;url='${target.href}'"/></head>
        <body style="font-family:sans-serif; text-align:center; padding:40px; color:#333;">
          Redirecting...
          <br><br>
          <a href="${target.href}">Click here if not redirected</a>
        </body>
        </html>
      `);
    }

    // Default: 302 redirect
    return res.redirect(302, target.href);

  } catch (err) {
    console.error("API Error:", err);
    return res.status(500).send("Server error");
  }
}
