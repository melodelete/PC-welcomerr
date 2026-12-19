import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({ 
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET,
});
(async () => {
app.event("member_joined_channel", async ({ event, say  }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome to the channel, <@${event.user}>! 🎉`);
    }
});
await app.start(process.env.PORT || 3000);
app.message("meow", async ({ message, say }) => { {
    await say("mrrp");
  }
});
app.message("lemon", async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await app.client.reactions.add({
      name: "fear",
      channel: message.channel,
      timestamp: message.ts,
    });
  }
});
app.logger.info("⚡️ PC Welcomer app is running!");
})();