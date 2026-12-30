const fs = require("fs");
const path = require("path");

const databaseDir = path.join(__dirname, "database");
const bansFile = path.join(databaseDir, "bans.json");

function ensureDatabase() {
  if (!fs.existsSync(databaseDir)) fs.mkdirSync(databaseDir, { recursive: true });
  if (!fs.existsSync(bansFile)) fs.writeFileSync(bansFile, "[]\n", "utf8");
}

function readBans() {
  ensureDatabase();
  try {
    return JSON.parse(fs.readFileSync(bansFile, "utf8"));
  } catch {
    return [];
  }
}

function addBan(entry) {
  const bans = readBans();
  bans.push({ ...entry, recordedAt: new Date().toISOString() });
  ensureDatabase();
  fs.writeFileSync(bansFile, JSON.stringify(bans, null, 2) + "\n", "utf8");
}

module.exports = { readBans, addBan };
