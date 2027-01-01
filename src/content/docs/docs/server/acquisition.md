---
title: Requests and downloads
description: "Optional: requests, indexers, quality profiles and download clients."
sidebar:
  order: 7
---

kownip is a media server first. It can also take requests and work with your download programs. This part is **off by
default**, and most people do not need it.

Use it only for things you have the right to download.

## Turn it on

1. In the admin portal, go to **Settings**, **General**, and turn on **Acquisition**. You can also set
   `KOWNIP_ACQUISITION_ENABLED=true`.
2. Restart kownip.
3. Give kownip a media folder it can write to. The install guide mounts it read-only: remove `:ro`.

**Requests** and **Downloads** now show in the admin portal.

If you turn it off again, kownip keeps your requests, indexers, download clients and history. They do nothing until you turn
it back on.

## Connect a download client

1. Go to **Downloads**, **Clients**, and add one.
2. Pick the program and type its address and sign-in.
3. Test it, then save.

kownip works with SABnzbd, NZBGet, qBittorrent, Transmission and Deluge. It also has downloaders of its own, so you can start
without another program.

## Add an indexer

An indexer is a service that lists what can be downloaded. kownip comes with none. Go to **Downloads**, **Indexers**, and add
your own with its URL and API key. kownip understands Newznab and Torznab, so a Prowlarr feed works too.

Many indexers limit how often you may ask. Set those limits in the indexer, and kownip stays under them.

## Choose the quality

A quality profile, under **Requests**, **Profiles**, says:

- which qualities kownip accepts,
- the quality at which it stops looking for a better file,
- whether it may replace a file with a better one.

## Requests

People ask for a title from **Search**, and follow it under **My Requests**. A request from someone who is not an admin waits
until an admin approves it on the **Requests** page. To skip that step, change it in the settings of that page.

Problems that people report on a title are under **Requests**, **Issues**.
