---
title: Report a problem
description: Who to tell, and what to include so a problem can be fixed.
sidebar:
  order: 2
---

## A problem with a title

A wrong poster, a broken file or missing subtitles are for the person who runs your server. Open the title, open its menu
and choose **Report a Problem**. Your admin sees it on the **Issues** page.

## A problem with kownip itself

Open an issue on [GitHub](https://github.com/kownip/kownip-server/issues). Look first if someone already did.

Include:

- **What you did, what you expected and what happened.**
- **Where:** the browser or device, and its version.
- **Which build.** Run this on the server and copy the line it prints:

  ```sh
  docker inspect kownip --format '{{ index .Config.Labels "org.opencontainers.image.revision" }}'
  ```

- **The log** from around that time. In the admin portal, open **Logs**, **Files** to save the lines.
- **For playback:** what **Insights**, **Live** says about the session.

:::caution[GitHub is public]
Everyone can read an issue. Take out names, addresses, titles and keys before you paste a log.
:::

## The bug button

The development image shows admins a round button, **Report a Bug**. It saves the report on your own server only, under **Bug
reports**. Nobody else gets it, so open an issue on GitHub too.
