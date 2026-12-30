const { addBan } = require("../db");
const logger = require("../utils/logger");
const { isGroupAdmin } = require("../utils/permissions");

module.exports = async function banCommand(bot, msg, rawTargetId) {
  const chatId = msg.chat.id;
  const callerId = msg.from.id;

  if (msg.chat.type === "private") {
    return bot.sendMessage(chatId, "Cette commande doit être utilisée dans un groupe.");
  }

  if (!rawTargetId) {
    return bot.sendMessage(chatId, "Utilisation : /ban ID_UTILISATEUR");
  }

  const targetId = Number(rawTargetId);
  if (!Number.isSafeInteger(targetId) || targetId <= 0) {
    return bot.sendMessage(chatId, "❌ Identifiant utilisateur invalide.");
  }

  try {
    const allowed = await isGroupAdmin(bot, chatId, callerId);
    if (!allowed) {
      return bot.sendMessage(chatId, "⛔ Seuls les administrateurs du groupe peuvent utiliser /ban.");
    }

    const botMember = await bot.getChatMember(chatId, bot.options?.username || (await bot.getMe()).id);
    if (!["administrator", "creator"].includes(botMember.status) ||
        (botMember.status === "administrator" && !botMember.can_restrict_members)) {
      return bot.sendMessage(chatId, "❌ Le bot doit être administrateur avec la permission de bannir des membres.");
    }

    const target = await bot.getChatMember(chatId, targetId);
    if (target.status === "creator" || target.status === "administrator") {
      return bot.sendMessage(chatId, "⛔ Le propriétaire et les administrateurs ne peuvent pas être bannis par cette commande.");
    }
    if (target.status === "kicked") {
      return bot.sendMessage(chatId, "ℹ️ Cet utilisateur est déjà banni.");
    }

    // Sans until_date, Telegram applique un bannissement sans date d'expiration.
    await bot.banChatMember(chatId, targetId, { revoke_messages: true });
    addBan({ chatId, userId: targetId, bannedBy: callerId, type: "permanent" });

    logger.info(`Bannissement permanent : user=${targetId}, chat=${chatId}, admin=${callerId}`);
    return bot.sendMessage(chatId, `🔨 Bannissement permanent effectué.\nID utilisateur : ${targetId}`);
  } catch (error) {
    logger.error(`Échec /ban : ${error.message}`);
    return bot.sendMessage(
      chatId,
      "❌ Impossible de bannir cet utilisateur. Vérifie son ID et les permissions du bot."
    );
  }
};
