const { createClient } = require("@supabase/supabase-js");
const s = createClient(
  "https://latjdtyppdmtvffspzey.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxhdGpkdHlwcGRtdHZmZnNwemV5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MjcyMjY4NiwiZXhwIjoyMDg4Mjk4Njg2fQ.VcV3r2IPSMj-vs0BPFuBFmF3oDKTANEUY5zXx18futg"
);

async function fix() {
  const { error } = await s.from("rooms").update({
    thumbnail: "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80"
    ]
  }).eq("slug", "sheesh-mahal-suite");

  if (error) {
    console.error("Error:", error.message);
  } else {
    console.log("Sheesh Mahal Suite images fixed");
  }
  process.exit(0);
}

fix();
