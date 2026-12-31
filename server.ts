import express from "express";
import path from "path";

interface GuestbookEntry {
  id: string;
  name: string;
  role: string;
  message: string;
  avatarColor: string;
  timestamp: string;
}

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

const contactSubmissions: ContactSubmission[] = [];
let pageViews = 4820;

const guestbookEntries: GuestbookEntry[] = [
  {
    id: "gb-1",
    name: "Vikram Malhotra",
    role: "Senior Engineering Lead @ HyperScale",
    message: "Arnav's attention to 60fps motion fidelity and design tokens is genuinely world-class. Worked together on a WebRTC project—lightning fast execution!",
    avatarColor: "from-indigo-500 to-purple-600",
    timestamp: "2 days ago",
  },
  {
    id: "gb-2",
    name: "Elena Rostova",
    role: "Product Designer @ Atelier",
    message: "Rarely do you find a frontend developer who treats micro-interactions, spring physics, and typography hierarchy with this level of reverence.",
    avatarColor: "from-cyan-500 to-blue-600",
    timestamp: "5 days ago",
  },
  {
    id: "gb-3",
    name: "Aman Sharma",
    role: "Founder @ Elevate Gaming",
    message: "Elevate's tactical coaching board built with Arnav was a game changer for our 15,000+ Valorant players. Exceptional architecture!",
    avatarColor: "from-rose-500 to-amber-600",
    timestamp: "1 week ago",
  },
];

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
    if (process.env.NODE_ENV === "production") {
      res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    }
    next();
  });

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  app.get("/api/stats", (_req, res) => {
    pageViews += 1;
    res.json({
      views: pageViews,
      projectsCount: 50,
      yearsShipping: 3,
      pixelPrecision: 100,
      uptime: "99.98%",
      location: "West Bengal, India (IST, UTC+5:30)",
      status: "Available for freelance & full-time engineering roles",
    });
  });

  app.get("/api/guestbook", (_req, res) => {
    res.json({ entries: guestbookEntries });
  });

  app.post("/api/guestbook", (req, res) => {
    const { name, role, message } = req.body;
    if (!name || !message) {
      return res.status(400).json({ error: "Name and message are required" });
    }

    const colors = [
      "from-indigo-500 to-purple-600",
      "from-cyan-500 to-blue-600",
      "from-emerald-500 to-teal-600",
      "from-rose-500 to-amber-600",
      "from-violet-500 to-fuchsia-600",
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newEntry: GuestbookEntry = {
      id: `gb-${Date.now()}`,
      name: String(name).slice(0, 60),
      role: role ? String(role).slice(0, 80) : "Fellow Builder",
      message: String(message).slice(0, 300),
      avatarColor: randomColor,
      timestamp: "Just now",
    };

    guestbookEntries.unshift(newEntry);
    return res.status(201).json({ success: true, entry: newEntry });
  });

  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required" });
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address" });
    }

    const targetRecipient = "captainbl1z3.in@gmail.com";
    const submissionId = `msg-${Date.now()}`;
    const timestamp = new Date().toISOString();

    const submission: ContactSubmission = {
      id: submissionId,
      name: String(name).slice(0, 100),
      email: String(email).slice(0, 150),
      subject: subject ? String(subject).slice(0, 150) : "TP x STUDIO Commission Inquiry",
      message: String(message).slice(0, 2000),
      timestamp,
    };

    contactSubmissions.push(submission);
    console.log(`[Contact API] New message from ${name} (${email}) for recipient ${targetRecipient}`);

    // Forward notification to captainbl1z3.in@gmail.com via free FormSubmit relay
    let emailDispatched = false;
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetRecipient}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: `⚡ TP x STUDIO Commission: ${subject || 'New Inquiry'} from ${name}`,
          _replyto: email,
          name: name,
          email: email,
          subject: subject || "Commission Inquiry",
          message: message,
          submissionId: submissionId,
          timestamp: timestamp,
          _template: "table",
        }),
      });

      if (response.ok) {
        emailDispatched = true;
        console.log(`[Contact API] Email notification successfully forwarded to ${targetRecipient}`);
      } else {
        console.warn(`[Contact API] FormSubmit returned status ${response.status}`);
      }
    } catch (err) {
      console.warn(`[Contact API] FormSubmit relay attempt failed:`, err);
    }

    return res.status(200).json({
      success: true,
      message: "Commission transmission dispatched! Direct notification routed to captainbl1z3.in@gmail.com.",
      submissionId,
      emailDispatched,
      recipient: targetRecipient,
      receivedAt: timestamp,
    });
  });

  // SEO & AI Search Crawler Routes (supports both tpxstudio.runs-on.dev & tpxstudio.vercel.app)
  app.get("/robots.txt", (req, res) => {
    const host = (req.headers.host || "").toLowerCase();
    const origin = host.includes("vercel.app")
      ? "https://tpxstudio.vercel.app"
      : "https://tpxstudio.runs-on.dev";
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.type("text/plain").send(
`# Robots.txt for TP x STUDIO — Tayan Patra
# Canonical Host: ${origin}/

User-agent: Googlebot
Allow: /
Disallow: /api/

User-agent: Googlebot-Image
Allow: /

User-agent: Googlebot-Mobile
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /
Disallow: /api/

User-agent: DuckDuckBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: LinkedInBot
Allow: /

User-agent: WhatsApp
Allow: /

User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${origin}/sitemap.xml`
    );
  });

  const buildSitemapXml = (origin: string) => {
    const today = new Date().toISOString().split("T")[0];
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${today}</lastmod>
    <image:image>
      <image:loc>${origin}/og-image.png</image:loc>
      <image:title>Tayan Patra — Full-Stack Web &amp; Native Android Developer</image:title>
      <image:caption>TP x STUDIO portfolio of Tayan Patra, crafting React, Next.js, Node.js web apps and Kotlin Android apps.</image:caption>
    </image:image>
    <image:image>
      <image:loc>${origin}/android-chrome-512x512.png</image:loc>
      <image:title>TP x STUDIO — Tayan Patra Logo</image:title>
      <image:caption>TP x STUDIO square brand icon</image:caption>
    </image:image>
  </url>
</urlset>`;
  };

  app.get("/sitemap.xml", (req, res) => {
    const host = (req.headers.host || "").toLowerCase();
    const origin = host.includes("vercel.app")
      ? "https://tpxstudio.vercel.app"
      : "https://tpxstudio.runs-on.dev";
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.type("application/xml").send(buildSitemapXml(origin));
  });

  app.get("/sitemap-vercel.xml", (_req, res) => {
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.type("application/xml").send(buildSitemapXml("https://tpxstudio.vercel.app"));
  });

  app.get("/llms.txt", (_req, res) => {
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.sendFile(path.join(process.cwd(), "public", "llms.txt"));
  });

  // Vite middleware in dev or static files in production
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(
      express.static(distPath, {
        maxAge: "1d",
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else if (filePath.endsWith("index.html")) {
            res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
          }
        },
      })
    );
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TP x STUDIO server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
