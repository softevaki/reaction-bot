const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Reaction bot is alive!');
});

app.listen(3000, () => {
    console.log('Web server running');
});

const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// === CONFIG: Triggers and Reactions ===
const triggerReactions = {
    "reese": ["<:pinkdih:1472388555304210482>", "<:reese:1472390469987078175>"],
    "evi": ["<:fih:1472387756826165448>", "<:evi:1472390345085026539>"],
    "lauryn": ["<:clockdiva:1472389448254754927>", "<:lauryn:1472390994828857530>"],
    "gelz": ["<:gelzwiggler:1472400791968153794>", "<:gelz:1472390391989928036>"],
    "nick": ["<:nicksbird:1472387801499832464>", "<:nick:1472398081655050463>"]
};

// === BOT READY ===
client.on('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

// === MESSAGE HANDLER ===
client.on('messageCreate', async (message) => {
    if (message.author.bot) return; // ignore other bots

    const content = message.content.toLowerCase();

    for (const trigger in triggerReactions) {
        if (content.includes(trigger)) {
            try {
                // react with each emoji in sequence
                for (const emoji of triggerReactions[trigger]) {
                    await message.react(emoji);
                }
            } catch (error) {
                console.error("Error reacting:", error);
            }
            break; // stop after first trigger match
        }
    }
});

// === LOGIN ===
client.login(process.env.TOKEN);


