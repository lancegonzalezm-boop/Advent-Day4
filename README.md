# Advent Day 4: Slack Welcomer Bot

A Slack bot for my channel #yoloooo on the Hack Club Slack. It welcomes people when they join, sends them a private intro, and says goodbye when they leave. Made for Hack Club Advent, Day 4.

## Demo
Join #yoloooo to see it in action: https://hackclub.enterprise.slack.com/archives/C0CTW57HWTB

<img width="2560" height="1528" alt="Screenshot 2026-12-18 145148" src="https://github.com/user-attachments/assets/3fe4de98-5738-40ad-8ac6-34b69ab06dd0" />

## What it does
- **Public welcome:** mentions new members in the channel when they join
- **Private intro (extra feature 1):** sends a message only the new member can see, using `chat.postEphemeral`
- **Goodbye message (extra feature 2):** posts a goodbye when someone leaves, using the `member_left_channel` event
- **Ignores itself:** the bot skips its own join and leave events so it never welcomes itself

Note: the private intro only shows up for the person who joined, and Slack removes it after they reload, so it won't stay in the channel history.

## Built with
- TypeScript
- Slack Bolt for JavaScript
- Vercel (`@vercel/slack-bolt`) for hosting
- ngrok for testing locally

## Environment variables
- `SLACK_BOT_TOKEN`
- `SLACK_SIGNING_SECRET`
- `CHANNEL_ID`

## Note
Day 4 is my bot. "Advent Welcomer Thingy" in the channel is a different Advent bot that was added for testing, and it isn't part of this project.
