
import dotenv from "dotenv";
dotenv.config();
import fetch from "node-fetch";
import express from "express";
import cookieParser from "cookie-parser";
import nodemailer from "nodemailer";

import crypto from "crypto";
import jwt from "jsonwebtoken";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import bcrypt from "bcrypt";
import cors from "cors"; 
import { db } from "./db.js";

import { redis } from "./redis.js";
import Fingerprint from 'express-fingerprint';
const app = express();
app.use(cookieParser());

app.use(Fingerprint({
  parameters: [
    Fingerprint.useragent,
    Fingerprint.acceptHeaders,
    Fingerprint.geoip,
  ]
}));

// static middleware will be configured after __dirname is initialized
const PORT = process.env.PORT || 3000;

// â”€â”€â”€â”€â”€ CONFIGURATION â”€â”€â”€â”€â”€
const ACCESS_EXPIRES = process.env.ACCESS_EXPIRES || "15m"; // Access token life
const REFRESH_DAYS = Number(process.env.REFRESH_DAYS || 30); // Refresh token life
const COOKIE_NAME = "refreshToken";

// â”€â”€â”€â”€â”€ MIDDLEWARE â”€â”€â”€â”€â”€
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve the frontend sibling folder (resolved from __dirname)
app.use(express.static(path.join(__dirname, '..', 'frontend_chefselect')));
// Serve global images folder used by multiple pages
app.use('/images', express.static(path.join(__dirname, '..', 'images')));
// 1. CORS (Merged from your snippet)
// We added 'credentials: true' so the browser allows the Secure Cookie to be sent.

const allowedOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:5500", // Live Server
  "http://localhost:5500"
];

app.use(cors({
  origin: function (origin, callback) {
    // allow non-browser tools (curl, postman)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.error("Blocked by CORS:", origin);
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"]
}));


//"http://127.0.0.1:5500"
// Handle preflight requests
app.options("*", cors());

// 2. Security Headers


app.use(
  helmet({
    crossOriginResourcePolicy: false
  })
);

app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],

      scriptSrc: [
        "'self'",
        "https://www.google.com",
        "https://www.gstatic.com", // Added for reCAPTCHA core logic
        "https://cdnjs.cloudflare.com"
      ],

      styleSrc: [
        "'self'",
        "'unsafe-inline'", // Kept because you have CSS in <style> tags
        "https://cdnjs.cloudflare.com"
      ],

      imgSrc: [
        "'self'",
        "data:",
        "https://www.gstatic.com" // Added for reCAPTCHA images/icons
      ],

      fontSrc: [
        "'self'",
        "https://cdnjs.cloudflare.com", // Font Awesome
        "data:"
      ],

      connectSrc: [
        "'self'",
        "http://localhost:3000",
        "http://127.0.0.1:5500",
        "https://www.google.com" // Required for reCAPTCHA verification
      ],

      frameSrc: [
        "https://www.google.com",
        "https://recaptcha.google.com" // Specifically for the reCAPTCHA challenge box
      ],

      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"]
    }
  })
);


// 3. Body Parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// 5. Rate Limiting
app.use(rateLimit({ 
  windowMs: 15 * 60 * 1000, 
  max: 200 
}));

// â”€â”€â”€â”€â”€ DATABASE CONNECTION TEST â”€â”€â”€â”€â”€
// (Merged from your snippet)
(async () => {
  try {
    await db.query("SELECT 1");
    console.log("âœ… MySQL connected successfully");
  } catch (err) {
    console.error("â Œ MySQL connection failed:", err.message);
  }
})();

// â”€â”€â”€â”€â”€ HELPER FUNCTIONS â”€â”€â”€â”€â”€

// Helper: SHA256 Hash
function sha256(str) {
  return crypto.createHash("sha256").update(str).digest("hex");
}


async function verifyRecaptcha(token, ip) {
  const res = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${process.env.RECAPTCHA_SECRET}&response=${token}&remoteip=${ip}`
    }
  );
  return await res.json();
}


// Helper: Generate Access JWT
function generateAccessToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: ACCESS_EXPIRES }
  );
}
// 🔧 REPLACE your csrfProtection middleware with this debug version:

async function csrfProtection(req, res, next) {
  try {
    const rawRefresh = req.cookies?.[COOKIE_NAME];
    const csrfHeader = req.headers['x-csrf-token'];

    console.log('🔍 CSRF Check:', {
      hasCookie: !!rawRefresh,
      hasHeader: !!csrfHeader,
      cookiePreview: rawRefresh ? rawRefresh.substring(0, 20) + '...' : 'NONE',
      headerPreview: csrfHeader ? csrfHeader.substring(0, 20) + '...' : 'NONE'
    });

    // must have both
    if (!rawRefresh || !csrfHeader) {
      console.error('❌ CSRF validation failed: missing token or session');
      return res.status(403).json({ 
        error: "CSRF validation failed (missing token or session)",
        details: {
          hasCookie: !!rawRefresh,
          hasHeader: !!csrfHeader
        }
      });
    }

    const refreshHash = sha256(String(rawRefresh));
    const row = await findRefreshRowByHash(refreshHash);
    
    if (!row || row.revoked) {
      console.error('❌ CSRF validation failed: invalid or revoked session');
      return res.status(403).json({ 
        error: "CSRF validation failed (invalid session)",
        details: { sessionFound: !!row, revoked: row?.revoked }
      });
    }

    const headerHash = sha256(String(csrfHeader));
    if (headerHash !== row.csrf_hash) {
      console.error('❌ CSRF validation failed: token mismatch');
      return res.status(403).json({ 
        error: "CSRF validation failed (mismatch)" 
      });
    }

    console.log('✅ CSRF validation passed');
    // Passed
    next();
  } catch (err) {
    console.error("CSRF middleware error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false
});




// Helper: Create & Store Refresh Token
// Helper: Create & Store Refresh Token (now returns { refreshToken, csrfToken })
async function createAndStoreRefreshToken(userId) {
  const refreshTokenRaw = crypto.randomBytes(64).toString("hex");
  const refreshTokenHash = sha256(refreshTokenRaw);

  // create csrf token for this session
  const csrfTokenRaw = crypto.randomBytes(32).toString("hex");
  const csrfTokenHash = sha256(csrfTokenRaw);

  const id = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000);

  await db.query(
    `INSERT INTO refresh_tokens (id, user_id, token_hash, csrf_hash, expires_at, revoked)
     VALUES (?, ?, ?, ?, ?, 0)`,
    [id, userId, refreshTokenHash, csrfTokenHash, expiresAt]
  );

  return { refreshTokenRaw, csrfTokenRaw };
}


// Helper: Revoke Refresh Token (by Hash)
async function revokeRefreshTokenByHash(tokenHash) {
  await db.query(`UPDATE refresh_tokens SET revoked = 1 WHERE token_hash = ?`, [tokenHash]);
}

// Helper: Revoke Refresh Token (by ID)
async function revokeRefreshTokenById(id) {
  await db.query(`UPDATE refresh_tokens SET revoked = 1 WHERE id = ?`, [id]);
}

// Helper: Find Refresh Token Row
async function findRefreshRowByHash(tokenHash) {
  const [rows] = await db.query(
    "SELECT * FROM refresh_tokens WHERE token_hash = ? LIMIT 1",
    [tokenHash]
  );
  return rows && rows.length ? rows[0] : null;
}
// ---------- Simple in-memory public-CSRF store (use Redis in prod) ----------
const PUBLIC_CSRF_STORE = new Map(); // key: hash, value: expiryTimestamp (ms)
function storePublicCsrf(hash, ttlMs = 5 * 60 * 1000) {
  const expires = Date.now() + ttlMs;
  PUBLIC_CSRF_STORE.set(hash, expires);
  // schedule cleanup after ttl
  setTimeout(() => PUBLIC_CSRF_STORE.delete(hash), ttlMs + 1000);
}
function checkAndConsumePublicCsrf(hash) {
  const exp = PUBLIC_CSRF_STORE.get(hash);
  if (!exp) return false;
  if (Date.now() > exp) { PUBLIC_CSRF_STORE.delete(hash); return false; }
  // optionally consume (one-time use)
  PUBLIC_CSRF_STORE.delete(hash);
  return true;
}

// endpoint to get public CSRF token
app.get("/csrf-public", (req, res) => {
  const token = crypto.randomBytes(32).toString("hex");
  const hash = sha256(token);
  storePublicCsrf(hash, 5 * 60 * 1000); // 5 minutes TTL
  // set cookie readable by JS (optional; for double-submit you can set cookie too)
  res.cookie("csrfPublic", token, { httpOnly: false, sameSite: "Lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge:   30*24*60*60*1000 });
  res.json({ csrfToken: token });
});

// middleware that validates public CSRF token (for unauthenticated routes)
function csrfPublicProtection(req, res, next) {
  const header = req.headers['x-csrf-token'];
  if (!header) return res.status(403).json({ error: "Missing CSRF token" });
  const hash = sha256(String(header));
  if (!checkAndConsumePublicCsrf(hash)) return res.status(403).json({ error: "Invalid or expired CSRF token" });
  next();
}


// Cookie Options
const cookieOptions = {
  httpOnly: true,        // JavaScript cannot access this (Security)
  secure: false,         // Set to TRUE if using HTTPS (Production)
  sameSite: "lax",       // Protects against CSRF
  path: "/",
  maxAge: REFRESH_DAYS * 24 * 60 * 60 * 1000
};
app.get("/csrf-token", (req, res) => {
  const token = crypto.randomBytes(32).toString("hex");
  // cookie must be readable by JS (double-submit), so httpOnly:false
  res.cookie("csrfToken", token, {
    httpOnly: false,
    sameSite: "lax",   // simpler for dev; if cross-site in prod, use 'none' + secure:true over HTTPS
    secure: true,     // set true in production over HTTPS
    path: "/"
  });
  res.json({ csrfToken: token });
});

// â”€â”€â”€â”€â”€ ROUTES â”€â”€â”€â”€â”€


// Check if device is banned
async function isDeviceBanned(deviceId, ip) {
  try {
    // ✅ FIX 1: Check database for explicit bans
    const [rows] = await db.query(
      "SELECT id FROM banned_devices WHERE device_id = ? OR ip_address = ? LIMIT 1",
      [deviceId, ip]
    );

    if (rows.length > 0) {
      console.log(`🚫 Device ${deviceId} is banned in database`);
      return true;
    }

    // ✅ FIX 2: Check Redis for rate-limit bans (catches manually deleted DB entries)
    const trackKey = `signup_attempts:${deviceId}`;
    const data = await redis.get(trackKey);

    if (data) {
      const attempts = JSON.parse(data);
      if (attempts.count >= 10) {
        console.log(`🚫 Device ${deviceId} is rate-limited in Redis (${attempts.count} attempts)`);
        return true;
      }
    }

    return false;
  } catch (err) {
    console.error("isDeviceBanned error:", err);
    return false; // Don't block on error
  }
}
// Track and auto-ban devices that signup too many times
async function trackAndCheckSignupAttempts(deviceId, ip, email) {
  const SIGNUP_LIMIT = 10; // Ban at exactly 10 signups
  const WINDOW_HOURS = 24; // Within 24 hours
  
  // Track in Redis with TTL
  const trackKey = `signup_attempts:${deviceId}`;
  
  try {
    const current = await redis.get(trackKey);
    const attempts = current ? JSON.parse(current) : { count: 0, emails: [], firstAttempt: Date.now() };
    
    // Increment count
    attempts.count += 1;
    attempts.emails.push({ email, timestamp: Date.now() });
    attempts.lastAttempt = Date.now();
    
    // Store back in Redis (24 hour TTL)
    await redis.setex(trackKey, WINDOW_HOURS * 3600, JSON.stringify(attempts));
    
    console.log(`📊 Device ${deviceId}: ${attempts.count} signups in ${WINDOW_HOURS}h`);
    
    // ✅ Check if threshold reached (>= not >)
    if (attempts.count >= SIGNUP_LIMIT) {
      // Auto-ban the device
      await db.query(
        "INSERT IGNORE INTO banned_devices (device_id, ip_address, reason, created_at) VALUES (?, ?, ?, NOW())",
        [deviceId, ip, `Auto-banned: ${attempts.count} signups in ${WINDOW_HOURS}h`]
      );
      
      console.log(`🚫 Auto-banned device ${deviceId} (IP: ${ip}) - ${attempts.count} signups`);
      return true; // Device is now banned
    }
    
    return false; // Device is OK
  } catch (err) {
    console.error("trackAndCheckSignupAttempts error:", err);
    return false; // Don't block on error
  }
}


// Generate 6-digit OTP
function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// server.js — replace the stubbed sendOTPEmail


async function sendOTPEmail(email, otp) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    // fallback to console log in dev
    console.log(`📧 OTP for ${email}: ${otp}`);
    return true;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true", // true for 465
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM || '"Chef Select" <no-reply@chefselect.local>',
    to: email,
    subject: "Your Chef Select verification code",
    text: `Your verification code is: ${otp}\nIt expires in 10 minutes.`,
    html: `<p>Your verification code is: <strong>${otp}</strong></p><p>It expires in 10 minutes.</p>`
  });

  console.log(`OTP email sent to ${email} messageId=${info.messageId}`);
  return true;
}
// Password reset email
async function sendResetEmail(email, resetLink) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    console.log(`🔗 Reset link for ${email}: ${resetLink}`);
    return true;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || '"Chef Select" <no-reply@chefselect.local>',
    to: email,
    subject: "Reset your Chef Select password",
    text: `Click this link to reset your password: ${resetLink}\nExpires in 15 minutes.`,
    html: `<p>Click this link to reset your password:</p><p><a href="${resetLink}">${resetLink}</a></p><p>Expires in 15 minutes.</p>`
  });

  return true;
}

// Health Check
app.get("/health", (req, res) => res.send("OK"));
// 🔧 SAFE: Refresh CSRF token anytime
app.get("/refresh-csrf", (req, res) => {
  const token = crypto.randomBytes(32).toString("hex");
  const hash = sha256(token);
  storePublicCsrf(hash, 5 * 60 * 1000);
  
  res.cookie("csrfToken", token, { 
    httpOnly: false, 
    sameSite: "Lax", 
    secure: process.env.NODE_ENV === "production", 
    path: "/" 
  });
  
  res.json({ 
    csrfToken: token,
    message: "CSRF token refreshed" 
  });
});


app.post("/signup/init", authLimiter, csrfPublicProtection, async (req, res) => {
  try {
    console.log("POST /signup/init body:", req.body);
    const deviceId = req.fingerprint?.hash || "unknown";
    const ip = req.ip;

    // Device ban check
    if (await isDeviceBanned(deviceId, ip)) {
      return res.status(403).json({ error: "Device blocked. Contact support." });
    }

    const {
      username,
      password,
      email,
      country,
      countryCode,
      address,
      lat,
      lng,
      phone,
      phone_operator,
      addrDesc,
      recaptchaToken,
      "g-recaptcha-token": altToken
    } = req.body;

    // VALIDATION (kept exactly)
    if (!username || username.length < 4) return res.status(400).json({ error: "Username too short" });
    if (!password || password.length < 8) return res.status(400).json({ error: "Password too short" });
   if (!email || !/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email)) return res.status(400).json({ error: "Only Gmail addresses are accepted" });

    // PHONE (Pak local)
    const phoneRaw = String(phone || "").trim();
    const phoneOperator = String(phone_operator || "telenor").toLowerCase();
    const digits = phoneRaw.replace(/\D+/g, "");
    if (!/^03\d{9}$/.test(digits)) {
      return res.status(400).json({ error: "Enter phone number in local format: 03XXXXXXXXX" });
    }
    const prefixMap = { telenor: "tel", jazz: "jz", zong: "zng", ufone: "uf" };
    if (!prefixMap[phoneOperator]) return res.status(400).json({ error: "Invalid mobile operator" });// LOCATION VALIDATION - FLEXIBLE & SMART (Server-side)
    let rawAddress = null;
    let latNum = null, lngNum = null;

    // Parse GPS coordinates if provided
    if (lat !== undefined && lat !== "" && lng !== undefined && lng !== "") {
      latNum = Number(lat);
      lngNum = Number(lng);
      
      if (Number.isFinite(latNum) && Number.isFinite(lngNum) &&
          latNum >= -90 && latNum <= 90 && lngNum >= -180 && lngNum <= 180) {
        rawAddress = `${latNum.toFixed(6)},${lngNum.toFixed(6)}`;
      }
    }

    // If no valid GPS, use street address
    if (!rawAddress && address && typeof address === "string" && address.trim().length >= 10) {
      rawAddress = address.trim().substring(0, 200); // Cap at 200 chars
    }

    // Must have SOMETHING for location (either GPS or street address)
    if (!rawAddress) {
      return res.status(400).json({ 
        error: "Please provide either a street address or use the location button" 
      });
    }

    // DELIVERY DETAILS validation - ALWAYS REQUIRED (increased to 20 chars)
    let desc = typeof addrDesc === "string" ? addrDesc.replace(/<\/?[^>]+>/g, "").trim() : "";
    if (desc.length < 20) {
      return res.status(400).json({ 
        error: "Please provide detailed delivery instructions (min 20 characters)" 
      });
    }
    const ADDR_DESC_ALLOWED_RE = /^[A-Za-z0-9 _\/\*\(\)@"'`;:\|\?<>.\+\-\^!]+$/;
    if (!ADDR_DESC_ALLOWED_RE.test(desc)) return res.status(400).json({ field: "address_description", error: 'Address description contains invalid characters. Allowed: letters, digits, space and _ / * () @ " \' ` ; : | ? < > . + - ^ !' });

    // Uniqueness checks (prevent sending OTP to already-registered)
    const [existingPhone] = await db.query("SELECT id FROM users WHERE phone = ? LIMIT 1", [digits]);
    if (existingPhone.length) return res.status(409).json({ error: "Phone number already registered" });
    const [existingEmail] = await db.query("SELECT id FROM users WHERE email = ? LIMIT 1", [String(email).toLowerCase()]);
    if (existingEmail.length) return res.status(409).json({ error: "Email already registered" });
    const [existingUser] = await db.query("SELECT id FROM users WHERE username = ? LIMIT 1", [username]);
    if (existingUser.length) return res.status(409).json({ error: "Username already taken" });

    // reCAPTCHA (same behavior + SKIP env)
    const token = recaptchaToken || altToken || null;
    if (!token && process.env.SKIP_RECAPTCHA !== "true") return res.status(400).json({ error: "Missing recaptcha token" });
    let captcha = { success: true };
    if (process.env.SKIP_RECAPTCHA !== "true") captcha = await verifyRecaptcha(token, req.ip);
    if (!captcha.success || (typeof captcha.score === "number" && captcha.score < 0.5)) return res.status(403).json({ error: "Captcha failed" });

    // ✅ FIX 3: Track signup attempt and check for abuse BEFORE sending OTP
    const shouldBan = await trackAndCheckSignupAttempts(deviceId, ip, String(email).toLowerCase());
    if (shouldBan) {
      return res.status(403).json({
        error: "Too many signup attempts from this device. Please try again later or contact support."
      });
    }

    // Generate OTP and store in Redis (10 minutes)
    const otp = generateOTP();
    const tempKey = `signup:${String(email).toLowerCase()}`;
    await redis.setex(tempKey, 600, JSON.stringify({
      username,
      password,
      email: String(email).toLowerCase(),
      country,
      countryCode,
      address,
      lat: latNum,
      lng: lngNum,
      phone: digits,
      phone_operator: phoneOperator,
      addrDesc: desc,
      deviceId,
      ip,
      otp,
      rawAddress
    }));

    try {
  await sendOTPEmail(email, otp);
} catch (err) {
  console.error("OTP email error:", err.message);

  return res.status(500).json({
    error: "Unable to send verification code. Please try again later."
  });
}


    return res.json({ success: true, message: "Verification code sent to your email", email: String(email).toLowerCase() });
  } catch (err) {
    console.error("Signup init error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// STEP 2: Verify OTP and complete signup
app.post("/signup/verify", authLimiter, async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ error: "Email and OTP required" });

    // Strict backend validation: OTP must be exactly 6 digits
    if (!/^\d{6}$/.test(String(otp || ''))) {
      return res.status(400).json({ error: "Invalid verification code format" });
    }

    const tempKey = `signup:${String(email).toLowerCase()}`;
    const dataStr = await redis.get(tempKey);
    if (!dataStr) return res.status(400).json({ error: "Verification expired. Please restart signup." });

    const data = JSON.parse(dataStr);
    if (data.otp !== String(otp)) return res.status(400).json({ error: "Invalid verification code" });

    // Build finalCountryCode exactly like original
    const finalCountryCode = String(data.country || data.countryCode || "PK").toUpperCase().slice(0, 2);

    // Create user (preserve insert columns and values)
    const hash = await bcrypt.hash(data.password, 12);

    try {
      // ✅ FIX: Build phone prefix map
const prefixMap = { telenor: "tel", jazz: "jz", zong: "zng", ufone: "uf" };
const phonePrefix = prefixMap[data.phone_operator] || "tel";

// --- START REPLACEMENT: create user inside a single transaction ---
let connection;
let userId = null;
try {
  connection = await db.getConnection();
  await connection.beginTransaction();

  const [insertRes] = await connection.query(
    `INSERT INTO users
     (username, password_hash, email, country, address, raw_address, address_description, phone, phone_prefixed)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.username,
      hash,
      data.email.toLowerCase(),
      finalCountryCode,
      (data.address || "").trim(),
      data.rawAddress || `${data.lat},${data.lng}`,
      data.addrDesc,
      data.phone,
      `${phonePrefix} ${data.phone}`
    ]
  );

  userId = insertRes.insertId;
  if (!userId) throw new Error('INSERT did not return insertId');

  // set logged-in flag in same transaction (so rollback reverts both)
  const [updateRes] = await connection.query(
    "UPDATE users SET is_logged_in = 1 WHERE id = ?",
    [userId]
  );

  if (updateRes.affectedRows !== 1) {
    throw new Error("LOGIN: is_logged_in NOT updated for userId " + userId);
  }

  await connection.commit();

  // debug logs (optional)
  console.log('════════ SIGNUP COMMIT ═════════');
  console.log('New User ID:', userId);
  console.log('updateRes.affectedRows:', updateRes.affectedRows);

  // release connection here (will be released in finally too)
} catch (err) {
  if (connection) await connection.rollback();
  console.error('❌ Signup transaction error (insert/update):', err);
  throw err; // outer catch will handle response
} finally {
  if (connection) connection.release();
}
// --- END REPLACEMENT ---

// ✅ FIX 4: Ban tracking now happens in /signup/init, not here
// Delete from Redis (cleanup)
await redis.del(tempKey);

      // Auto-login (create refresh + csrf, set cookies)
      const { refreshTokenRaw, csrfTokenRaw } = await createAndStoreRefreshToken(userId);
      const accessToken = generateAccessToken({ id: userId, username: data.username });
      const secureFlag = process.env.NODE_ENV === "production";
      const sameSiteMode = secureFlag ? "None" : "Lax";

      res.cookie(COOKIE_NAME, refreshTokenRaw, { httpOnly: true, secure: secureFlag, sameSite: sameSiteMode, path: "/", maxAge: 30 * 24 * 60 * 60 * 1000 });
      res.cookie("csrfToken", csrfTokenRaw, { httpOnly: false, secure: secureFlag, sameSite: sameSiteMode, path: "/" });

      return res.status(201).json({ success: true, accessToken, csrfToken: csrfTokenRaw, username: data.username });
    } catch (err) {
      // Preserve original duplicate-entry handling (race protection)
      if (err.code === "ER_DUP_ENTRY") {
        if (err.message.includes("uniq_phone")) return res.status(409).json({ error: "Phone number already registered" });
        if (err.message.includes("uniq_email")) return res.status(409).json({ error: "Email already registered" });
        if (err.message.includes("uniq_username")) return res.status(409).json({ error: "Username already taken" });
      }
      throw err;
    }
  } catch (err) {
    console.error("Signup verify error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// ADMIN: Ban device
app.post("/admin/ban-device", authMiddleware, async (req, res) => {
  const { deviceId, ip, reason } = req.body;
  await db.query(
    "INSERT IGNORE INTO banned_devices (device_id, ip_address, reason) VALUES (?, ?, ?)",
    [deviceId, ip, reason || "Manual ban"]
  );
  return res.json({ success: true });
});
// ✅ ADMIN: Unban device (clears BOTH DB and Redis atomically)
app.post("/admin/unban-device", authMiddleware, async (req, res) => {
  try {
    if (!req.body.deviceId) {
      return res.status(400).json({ error: "deviceId required" });
    }

    const { deviceId } = req.body;
    const trackKey = `signup_attempts:${deviceId}`;

    // ✅ FIX 5: Clear Redis FIRST (more critical), then database
    // This ensures if DB fails, Redis is still cleared
    await redis.del(trackKey);

    // Remove from database
    const [result] = await db.query(
      "DELETE FROM banned_devices WHERE device_id = ?",
      [deviceId]
    );

    // ✅ Verify it was actually banned
    if (result.affectedRows === 0) {
      console.warn(`⚠️ Device ${deviceId} was not in ban list, but Redis was cleared`);
    }

    // ✅ Double-check: Verify ban is actually cleared
    const [checkRows] = await db.query(
      "SELECT id FROM banned_devices WHERE device_id = ? LIMIT 1",
      [deviceId]
    );

    if (checkRows.length > 0) {
      return res.status(500).json({
        error: "Failed to clear device ban from database",
        code: "BAN_STILL_EXISTS"
      });
    }

    const redisCheck = await redis.get(trackKey);
    if (redisCheck) {
      return res.status(500).json({
        error: "Failed to clear device tracking from Redis",
        code: "TRACKING_STILL_EXISTS"
      });
    }

    console.log(`✅ Device ${deviceId} unbanned successfully (DB + Redis cleared and verified)`);

    return res.json({
      success: true,
      message: "Device unbanned",
      deviceId,
      verified: true
    });
  } catch (err) {
    console.error("Unban error:", err);
    return res.status(500).json({
      error: "Server error during unban",
      code: "UNBAN_ERROR"
    });
  }
});

// 🔥 NEW ENDPOINT - ADD HERE:
// Admin: View device signup attempts and ban status
app.get("/admin/device-stats/:deviceId", authMiddleware, async (req, res) => {
  try {
    const { deviceId } = req.params;
    
    // Get Redis tracking data
    const trackKey = `signup_attempts:${deviceId}`;
    const data = await redis.get(trackKey);
    const attempts = data ? JSON.parse(data) : null;
    
    // Get ban status from DB
    const [banRows] = await db.query(
      "SELECT * FROM banned_devices WHERE device_id = ? LIMIT 1",
      [deviceId]
    );
    
    return res.json({
      deviceId,
      isBanned: banRows.length > 0,
      banInfo: banRows[0] || null,
      attempts
    });
  } catch (err) {
    console.error("device-stats error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Original single-step signup route preserved (unchanged behavior)
app.post("/signup", authLimiter, csrfPublicProtection, async (req, res) => {
  try {
    console.log("POST /signup body:", req.body);

   const {
      username,
      password,
      email,
      country,
      countryCode,
      address,
      lat,
      lng,
      recaptchaToken,
      "g-recaptcha-token": altToken
    } = req.body;
    let finalCountryCode = country || countryCode || "PK";

    // 3. SANITIZE: Force 2 uppercase letters
    finalCountryCode = String(finalCountryCode).toUpperCase().slice(0, 2);
    /* ---------- CAPTCHA ---------- */
    const token = recaptchaToken || altToken || null;

    if (!token && process.env.SKIP_RECAPTCHA !== "true") {
      return res.status(400).json({ error: "Missing recaptcha token" });
    }

    let captcha = { success: true };
    if (process.env.SKIP_RECAPTCHA !== "true") {
      captcha = await verifyRecaptcha(token, req.ip);
    }

    if (
      !captcha.success ||
      (typeof captcha.score === "number" && captcha.score < 0.5)
    ) {
      return res.status(403).json({ error: "Captcha failed" });
    }

    /* ---------- VALIDATION ---------- */
    if (!username || username.length < 4)
      return res.status(400).json({ error: "Username too short" });

    if (!password || password.length < 8)
      return res.status(400).json({ error: "Password too short" });

    if (!email || !/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email))
      return res.status(400).json({ error: "Only Gmail addresses are accepted" });

    /* ---------- PHONE (PAK LOCAL ONLY) ---------- */
    const phoneRaw = String(req.body.phone || "").trim();
    const phoneOperator = String(req.body.phone_operator || "telenor").toLowerCase();
    const digits = phoneRaw.replace(/\D+/g, "");

    if (!/^03\d{9}$/.test(digits)) {
      return res.status(400).json({ error: "Enter phone number in local format: 03XXXXXXXXX" });
    }

    const prefixMap = {
      telenor: "tel",
      jazz: "jz",
      zong: "zng",
      ufone: "uf"
    };

    if (!prefixMap[phoneOperator]) {
      return res.status(400).json({ error: "Invalid mobile operator" });
    }

    const phoneToStore = digits;
    const phonePrefixed = `${prefixMap[phoneOperator]} ${digits}`;

    // duplicate phone check
    const [existingPhone] = await db.query(
      "SELECT id FROM users WHERE phone = ? LIMIT 1",
      [phoneToStore]
    );

    if (existingPhone.length) {
      return res.status(409).json({ error: "Phone number already registered" });
    }

    /* ---------- LOCATION (COORDINATES ONLY) ---------- */
    function coordinatesError(msg = "Invalid coordinates. Use the 'Use location' button or enter: Lat 31.5826, Lng 74.3276") {
      return res.status(400).json({ field: "coordinates", error: msg });
    }

    let rawAddress = null;
    let latNum = null;
    let lngNum = null;

    if (lat !== undefined && lat !== "" && lng !== undefined && lng !== "") {
      latNum = Number(lat);
      lngNum = Number(lng);

      if (!Number.isFinite(latNum) || !Number.isFinite(lngNum)) {
        return coordinatesError("Coordinates must be numeric. Use the 'Use location' button.");
      }
      if (latNum < -90 || latNum > 90 || lngNum < -180 || lngNum > 180) {
        return coordinatesError("Coordinates out of range. Use the 'Use location' button.");
      }

      rawAddress = `${latNum.toFixed(6)},${lngNum.toFixed(6)}`;
    } else {
      if (!address || typeof address !== "string" || !address.trim()) {
        return coordinatesError("Coordinates missing. Press 'Use location' or enter: Lat xx.xxxx, Lng yy.yyyy");
      }

      const m = address.trim().match(/^Lat\s*(-?\d{1,3}(?:\.\d+)?),\s*Lng\s*(-?\d{1,3}(?:\.\d+)?)$/i);
      if (!m) {
        return coordinatesError("Coordinates format invalid. Use: Lat 31.5826, Lng 74.3276 or press 'Use location'.");
      }

      latNum = Number(m[1]);
      lngNum = Number(m[2]);

      if (!Number.isFinite(latNum) || !Number.isFinite(lngNum)) {
        return coordinatesError("Extracted coordinates are invalid. Please press 'Use location'.");
      }
      if (latNum < -90 || latNum > 90 || lngNum < -180 || lngNum > 180) {
        return coordinatesError("Extracted coordinates are out of range. Please press 'Use location'.");
      }

      rawAddress = `${latNum.toFixed(6)},${lngNum.toFixed(6)}`;
    }

    /* ---------- LOCATION DESCRIPTION (REQUIRED) ---------- */

    let addrDesc =
      typeof req.body.addrDesc === "string"
        ? req.body.addrDesc.replace(/<\/?[^>]+>/g, "").trim()
        : "";

    if (addrDesc.length < 15) {
      return res.status(400).json({ error: "Please describe your location clearly (min 15 characters)" });
    }

    addrDesc = addrDesc.slice(0, 500);
    const ADDR_DESC_ALLOWED_RE = /^[A-Za-z0-9 _\/\*\(\)@"'`;:\|\?<>.\+\-\^!]+$/;

    if (!ADDR_DESC_ALLOWED_RE.test(addrDesc)) {
      return res.status(400).json({
        field: "address_description",
        error: 'Address description contains invalid characters. Allowed: letters, digits, space and _ / * () @ " \' ` ; : | ? < > . + - ^ !'
      });
    }

    /* ---------- CREATE USER ---------- */
    const hash = await bcrypt.hash(password, 12);

   const [result] = await db.query(
      `INSERT INTO users
       (username, password_hash, email, country, address, raw_address, address_description, phone, phone_prefixed)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        username,
        hash,
        email.toLowerCase(),
        finalCountryCode,
        rawAddress, // Store whatever location they provided (GPS or street address)
        rawAddress, // raw_address also stores the same (for backward compatibility)
        addrDesc,
        phoneToStore,
        phonePrefixed
      ]
    );

    const userId = result.insertId;

    /* ---------- AUTO LOGIN ---------- */
    const { refreshTokenRaw, csrfTokenRaw } = await createAndStoreRefreshToken(userId);

    const accessToken = generateAccessToken({ id: userId, username });

    const secureFlag = process.env.NODE_ENV === "production";
    const sameSiteMode = secureFlag ? "None" : "Lax";

    res.cookie(COOKIE_NAME, refreshTokenRaw, {
      httpOnly: true,
      secure: secureFlag,
      sameSite: sameSiteMode,
      path: "/",
      maxAge: 30 * 24 * 60 * 60 * 1000
    });

    res.cookie("csrfToken", csrfTokenRaw, {
      httpOnly: false,
      secure: secureFlag,
      sameSite: sameSiteMode,
      path: "/"
    });

    return res.status(201).json({
      success: true,
      accessToken,
      csrfToken: csrfTokenRaw,
      username
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      if (err.message.includes("uniq_phone")) {
        return res.status(409).json({ error: "Phone number already registered" });
      }
      if (err.message.includes("uniq_email")) {
        return res.status(409).json({ error: "Email already registered" });
      }
      if (err.message.includes("uniq_username")) {
        return res.status(409).json({ error: "Username already taken" });
      }
    }

    console.error("Signup error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});


// LOGIN Route

app.post("/login", authLimiter, async (req, res) => {
  try {
    const { id, password } = req.body;
    if (!id || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }

    let rows;
    if (/^\d+$/.test(String(id))) {
      [rows] = await db.query(
        "SELECT id, username, password_hash, is_logged_in FROM users WHERE id = ? LIMIT 1",
        [id]
      );
    } else {
      [rows] = await db.query(
        "SELECT id, username, password_hash, is_logged_in FROM users WHERE username = ? LIMIT 1",
        [id]
      );
    }

    if (!rows.length) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // ✅ Check if already logged in elsewhere
    if (user.is_logged_in === 1) {
      console.log(`⚠️ User ${user.username} already logged in - forcing new session`);
    }

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const { refreshTokenRaw, csrfTokenRaw } = await createAndStoreRefreshToken(user.id);

    // ✅ CRITICAL: Set is_logged_in = 1 using explicit transaction
    let connection;
    try {
      connection = await db.getConnection();
      await connection.beginTransaction();
      
      const [loginUpdateResult] = await connection.query(
        "UPDATE users SET is_logged_in = 1 WHERE id = ?",
        [user.id]  // ✅ CORRECT: user.id (not userId)
      );
      
      await connection.commit();
      
      console.log('═══════════════════════════════════════');
      console.log('🔍 LOGIN UPDATE (TRANSACTION COMMITTED):');
      console.log('User ID:', user.id);
      console.log('affectedRows:', loginUpdateResult.affectedRows);
      
      // ✅ Check within same connection
      const [verifyInside] = await connection.query(
        "SELECT id, username, is_logged_in FROM users WHERE id = ?",
        [user.id]  // ✅ CORRECT: user.id
      );
      console.log('✅ INSIDE connection:', verifyInside[0]);
      
    } catch (err) {
      if (connection) await connection.rollback();
      console.error("❌ Login transaction error:", err);
      throw err;
    } finally {
      if (connection) connection.release();
    }

    // ✅ FIX 6: Verify state persisted from pool connection
    await new Promise(resolve => setTimeout(resolve, 100)); // Wait 100ms for replication

    const [verifyOutside] = await db.query(
      "SELECT id, username, is_logged_in FROM users WHERE id = ?",
      [user.id]
    );

    if (verifyOutside[0]?.is_logged_in !== 1) {
      console.error('❌ CRITICAL: is_logged_in not persisted!');
      console.error('Verification failed:', verifyOutside[0]);
      throw new Error("Login state verification failed");
    }

    console.log(`✅ LOGIN VERIFIED: User ${user.id} is_logged_in = 1`);
    console.log('═══════════════════════════════════════');

    const secureFlag = process.env.NODE_ENV === "production" && process.env.FORCE_HTTPS === "true";
    const sameSiteMode = secureFlag ? "None" : "Lax";

    res.cookie(COOKIE_NAME, refreshTokenRaw, {
      httpOnly: true,
      secure: secureFlag,
      sameSite: sameSiteMode,
      path: "/",
      maxAge: 30 * 24 * 60 * 60 * 1000
    });

    res.cookie("csrfToken", csrfTokenRaw, {
      httpOnly: false,
      secure: secureFlag,
      sameSite: sameSiteMode,
      path: "/"
    });

    console.log(`✅ User ${user.username} logged in successfully (is_logged_in set to 1)`);

    return res.json({
      success: true,
      accessToken,
      csrfToken: csrfTokenRaw
    });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});
// REFRESH Route (Get new Access Token using Cookie)
app.post("/refresh", async (req, res) => {
  try {
    const rawRefresh = req.cookies?.[COOKIE_NAME];
    if (!rawRefresh) {
      return res.status(401).json({ error: "No refresh token" });
    }

    const refreshHash = sha256(rawRefresh);
    const row = await findRefreshRowByHash(refreshHash);

    if (!row || row.revoked) {
      return res.status(401).json({ error: "Invalid refresh token" });
    }

    // Expiry check
    if (new Date(row.expires_at) < new Date()) {
      await revokeRefreshTokenById(row.id);
      return res.status(401).json({ error: "Refresh token expired" });
    }

    // Load user
    const [users] = await db.query(
      "SELECT id, username FROM users WHERE id = ? LIMIT 1",
      [row.user_id]
    );

    if (!users.length) {
      await revokeRefreshTokenById(row.id);
      return res.status(401).json({ error: "Invalid refresh token user" });
    }

    const user = users[0];

    // 🔁 ROTATION: revoke old session
    await revokeRefreshTokenById(row.id);

    // 🔐 Issue new refresh + CSRF (BOUND TO NEW ROW)
    const {
      refreshTokenRaw: newRefreshRaw,
      csrfTokenRaw: newCsrfRaw
    } = await createAndStoreRefreshToken(user.id);

    const accessToken = generateAccessToken(user);
    const secureFlag = process.env.NODE_ENV === "production";

    // 🍪 Set new refresh cookie
   const sameSiteMode = secureFlag ? "None" : "Lax";

res.cookie(COOKIE_NAME, newRefreshRaw, {
  httpOnly: true,
  secure: secureFlag,
  sameSite: sameSiteMode,
  path: "/",
  maxAge: 30 * 24 * 60 * 60 * 1000
});

// CSRF cookie
res.cookie("csrfToken", newCsrfRaw, {
  httpOnly: false,
  secure: secureFlag,
  sameSite: sameSiteMode,
  path: "/"
});


    // ✅ Send new tokens
    return res.json({
      success: true,
      accessToken,
      csrfToken: newCsrfRaw
    });

  } catch (err) {
    console.error("Refresh error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});


// LOGOUT Route
// 🔧 REPLACE YOUR LOGOUT ROUTE WITH THIS ULTRA-STRICT VERSION:

app.post("/logout", authMiddleware, csrfProtection, async (req, res) => {
  try {
    const userId = req.user.id;
    
    console.log(`📤 Logout request from user ID: ${userId}`);
    
    // ✅ STEP 1: Verify user exists
    const [rows] = await db.query(
      "SELECT id, username, is_logged_in FROM users WHERE id = ? LIMIT 1",
      [userId]
    );
    
    if (!rows.length) {
      console.error(`❌ Logout failed: User ${userId} not found`);
      return res.status(404).json({ 
        error: "User not found",
        code: "USER_NOT_FOUND"
      });
    }
    
    const user = rows[0];
    
    // ✅ STEP 2: Check if already logged out
    if (user.is_logged_in !== 1) {
      console.warn(`⚠️ User ${user.username} already logged out (is_logged_in = 0)`);
      
      await db.query("UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?", [userId]);
      res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: "lax", path: "/" });
      res.clearCookie("csrfToken", { httpOnly: false, path: "/" });
      
      return res.json({ 
        success: true, 
        warning: "Already logged out",
        code: "ALREADY_LOGGED_OUT"
      });
    }
    
    // ✅ STEP 3: Update is_logged_in = 0 with transaction
    let logoutConnection;
    try {
      logoutConnection = await db.getConnection();
      await logoutConnection.beginTransaction();
      
      const [updateResult] = await logoutConnection.query(
        "UPDATE users SET is_logged_in = 0 WHERE id = ?",
        [userId]
      );
      
      await logoutConnection.commit();
      
      console.log(`✅ Logout committed: affectedRows=${updateResult.affectedRows}`);
      
      if (updateResult.affectedRows !== 1) {
        console.error(`❌ DB update failed for user ${userId}`);
        return res.status(500).json({ 
          error: "Failed to update logout status",
          code: "DB_UPDATE_FAILED"
        });
      }
      
    } catch (err) {
      if (logoutConnection) await logoutConnection.rollback();
      console.error("❌ Logout transaction error:", err);
      throw err;
    } finally {
      if (logoutConnection) logoutConnection.release();
    }
    
    // ✅ STEP 4: Revoke all refresh tokens
    await db.query("UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?", [userId]);

    // ✅ FIX 7: Verify logout state persisted from pool connection
    await new Promise(resolve => setTimeout(resolve, 50)); // Wait 50ms for replication

    const [verifyLogout] = await db.query(
      "SELECT id, username, is_logged_in FROM users WHERE id = ?",
      [userId]
    );

    if (verifyLogout[0]?.is_logged_in !== 0) {
      console.error('❌ CRITICAL: Logout state verification failed!');
      console.error('User is still logged in:', verifyLogout[0]);
      // Continue anyway, but log the error
    } else {
      console.log(`✅ LOGOUT VERIFIED: User ${userId} is_logged_in = 0`);
    }

    // ✅ STEP 5: Clear cookies
    res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: "lax", path: "/" });
    res.clearCookie("csrfToken", { httpOnly: false, path: "/" });

    console.log(`✅ User ${user.username} logged out successfully`);
    
    return res.json({ 
      success: true,
      message: "Logged out successfully",
      code: "LOGOUT_SUCCESS"
    });
    
  } catch (err) {
    console.error("❌ Logout error:", err);
    return res.status(500).json({ 
      error: "Server error during logout",
      code: "LOGOUT_SERVER_ERROR"
    });
  }
});


// AUTH Middleware
function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }
  
  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;                                                             
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}






// GET CURRENT USER DATA
app.get("/me", authMiddleware, async (req, res) => {
  try {
    // Query only columns that exist in your DB
    const [rows] = await db.query(
      `SELECT username, email, phone, phone_prefixed, 
              address, raw_address, address_description 
       FROM users WHERE id = ?`,
      [req.user.id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "User not found" });
    }

    const user = rows[0];

    // Derive phone operator from phone_prefixed
    let phoneOperator = null;
    if (user.phone_prefixed) {
      const prefix = String(user.phone_prefixed).split(' ')[0].toLowerCase();
      const map = { tel: 'Telenor', jz: 'Jazz', zng: 'Zong', uf: 'Ufone' };
      phoneOperator = map[prefix] || 'Unknown';
    }

    // Parse coordinates from raw_address if needed for display
    let lat = null;
    let lng = null;
    if (user.raw_address) {
      // raw_address format: "31.5826,74.3276"
      const parts = String(user.raw_address).split(',');
      if (parts.length === 2) {
        lat = parseFloat(parts[0]);
        lng = parseFloat(parts[1]);
      }
    }

    // Send response with all available data
    return res.json({
      username: user.username,
      email: user.email,
      phone: user.phone,
      phone_operator: phoneOperator,
      address: user.address, // "Lat 31.5826, Lng 74.3276"
      raw_address: user.raw_address, // "31.5826,74.3276"
      address_description: user.address_description,
      // Send parsed coordinates for convenience (derived from raw_address)
      lat: lat,
      lng: lng
    });

  } catch (err) {
    console.error("Error fetching user profile:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// DELETE Account (authenticated + CSRF protected)
app.delete("/delete-account", authLimiter, authMiddleware, csrfProtection, async (req, res) => {
  try {
    const userId = req.user.id;

    // Revoke all refresh tokens for this user
    await db.query("UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?", [userId]);

    // Delete user record (hard delete). If you prefer soft-delete, change this to an UPDATE flag.
    await db.query("DELETE FROM users WHERE id = ?", [userId]);

    // Clear cookies on the client
    res.clearCookie(COOKIE_NAME, { httpOnly: true, sameSite: "strict", path: "/" });
    res.clearCookie("csrfToken", { httpOnly: false, path: "/" });

    return res.json({ success: true, message: "Account deleted" });
  } catch (err) {
    console.error("Delete account error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});
// REQUEST PASSWORD RESET
app.post("/forgot-password", authLimiter, async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email) return res.status(400).json({ error: "Email required" });
    if (!username) return res.status(400).json({ error: "Username required" });

    // Strictly accept Gmail only
    if (!/^[A-Za-z0-9._%+-]+@gmail\.com$/i.test(String(email).trim())) {
      return res.status(400).json({ error: "Only Gmail addresses are accepted" });
    }

    const [users] = await db.query("SELECT id, username FROM users WHERE email = ? LIMIT 1", [email.toLowerCase()]);

    if (!users.length) {
      return res.status(404).json({ error: "No account found for that Gmail" });
    }

    const user = users[0];
    if (String(user.username) !== String(username)) {
      return res.status(400).json({ error: "Username does not match the provided Gmail" });
    }

    // At this point we have a matching account — create reset token & send
    const token = crypto.randomBytes(32).toString("hex");
    await redis.setex(`reset:${sha256(token)}`, 900, user.id); // 15min

    const resetLink = `http://localhost:3000/reset-password.html?token=${token}`;
    await sendResetEmail(email, resetLink);

    return res.json({ success: true, message: "Reset link sent to the provided Gmail" });
  } catch (err) {
    console.error("Forgot password error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// COMPLETE PASSWORD RESET
app.post("/reset-password", async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) return res.status(400).json({ error: "Token and new password required" });
    if (newPassword.length < 8) return res.status(400).json({ error: "Password must be 8+ characters" });

    const userId = await redis.get(`reset:${sha256(token)}`);
    if (!userId) return res.status(400).json({ error: "Invalid or expired reset link" });

    const hash = await bcrypt.hash(newPassword, 12);
    await db.query("UPDATE users SET password_hash = ? WHERE id = ?", [hash, userId]);
    
    // Revoke all sessions for security
    await db.query("UPDATE refresh_tokens SET revoked = 1 WHERE user_id = ?", [userId]);
    
    await redis.del(`reset:${sha256(token)}`);
    
    return res.json({ success: true, message: "Password reset successful" });
  } catch (err) {
    console.error("Reset password error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});