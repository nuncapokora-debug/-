async function isGroupAdmin(bot, chatId, userId) {
  const member = await bot.getChatMember(chatId, userId);
  return member.status === "creator" || member.status === "administrator";
}

module.exports = { isGroupAdmin };
