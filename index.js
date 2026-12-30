require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");
const config = require("./config");
const logger = require("./utils/logger");
const banCommand = require("./commands/ban");

if (!config.BOT_TOKEN) {
  logger.error("BOT_TOKEN manquant. Configure le fichier .env.");
  process.exit(1);
}

const bot = new TelegramBot(config.BOT_TOKEN, { polling: true });

bot.onText(/^\/ban(?:@\w+)?(?:\s+(\d+))?$/, async (msg, match) => {
  await banCommand(bot, msg, match[1]);
});

bot.on("polling_error", (error) => {
  logger.error(`Telegram polling : ${error.message}`);
});

process.on("unhandledRejection", (error) => {
  logger.error(`Promesse non gérée : ${error?.stack || error}`);
});

process.on("uncaughtException", (error) => {
  logger.error(`Exception non gérée : ${error.stack || error}`);
  process.exit(1);
});

logger.info("POKORA BAN BOT démarré.");
