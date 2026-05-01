const { Client, GatewayIntentBits } = require('discord.js');
const util = require('minecraft-server-util');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const TOKEN = process.env.TOKEN; // put in secrets
const SERVER_IP = "lunar.mcserver.in"; // change this
const SERVER_PORT = 25565;

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'status') {
    await interaction.reply("Checking server...");

    try {
      const status = await util.status(SERVER_IP, SERVER_PORT);

      await interaction.editReply(`
🟢 **Server Online**
IP: ${SERVER_IP}
Players: ${status.players.online}/${status.players.max}
Version: ${status.version.name}
MOTD: ${status.motd.clean}
      `);
    } catch (error) {
      await interaction.editReply(`
🔴 **Server Offline**
IP: ${SERVER_IP}
      `);
    }
  }
});

client.login(TOKEN);