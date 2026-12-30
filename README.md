# 👑 POKORA BAN BOT

Bot Telegram avec une seule commande : `/ban`.

## Contenu
- `index.js` : démarrage du bot
- `config.js` : configuration
- `db.js` : enregistrement local des bannissements
- `commands/ban.js` : commande unique `/ban`
- `utils/permissions.js` : contrôle des administrateurs
- `utils/logger.js` : journalisation
- `database/bans.json` : historique local des bannissements

## Installation
1. Crée un fichier `.env` à partir de `.env.example`.
2. Mets ton token Telegram dans `.env`.
3. Dans le terminal, exécute :
   ```bash
   npm install
   npm start
   ```

## Utilisation
Dans un groupe Telegram où le bot est administrateur :
```text
/ban 123456789
```
Remplace le nombre par l'identifiant Telegram du membre.

Le bot doit avoir la permission « Bannir des utilisateurs ». Seuls les administrateurs du groupe peuvent utiliser la commande. Le bannissement est sans date d'expiration, mais un administrateur autorisé peut toujours le lever.

## Sécurité
Ne publie jamais ton token dans GitHub. Ajoute-le uniquement dans `.env` sur ton hébergement. Si un token a déjà été exposé, révoque-le via BotFather et génère-en un nouveau.

## Note d'hébergement
GitHub stocke le code, mais ne fait pas tourner le bot en continu à lui seul. Pour le garder actif, utilise un hébergeur Node.js ou un serveur.
