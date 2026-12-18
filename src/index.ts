import {App} from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
app.event('member_joined_channel', async ({event, say, context, client}) => {
    if (event.user === context.botUserId) return;    
    if(event.channel === process.env.CHANNEL_ID) {
        await say(`Welcome to the channel, <@${event.user}>!`);
        await client.chat.postEphemeral({
            channel: event.channel,
            user: event.user,
            text: 'Welcome to the channel! Please make sure to read the channel guidelines and introduce yourself.'
        });
    }
});
app.event('member_left_channel', async ({event, say, context}) => {
    if (event.user === context.botUserId) return;
    if(event.channel === process.env.CHANNEL_ID) {
        await say(`Goodbye, <@${event.user}>! We hope to see you again soon.`);
    }
});
await app.start(process.env.PORT || 3000);

app.logger.info('Your Slack bot is running!');
})();