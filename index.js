import { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } from 'discord.js';

// === CONFIG ===
const TOKEN = "YOUR_BOT_TOKEN_HERE";     // Put your bot token here
const CLIENT_ID = "YOUR_CLIENT_ID_HERE"; // Your Application ID

// Create bot client
const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

// Slash commands
const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Replies with Pong!')
].map(cmd => cmd.toJSON());

// Register commands
const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
  try {
    console.log('Registering slash commands...');
    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      { body: commands }
    );
    console.log('✅ Commands registered!');
  } catch (err) {
    console.error(err);
  }
})();

// Ready event
client.once('ready', () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

// Command handler
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('🏓 Pong!');
  }
});

// Login
client.login(TOKEN);
