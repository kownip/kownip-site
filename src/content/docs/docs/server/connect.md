---
title: Find and reach your server
description: How the apps find your kownip server at home, how they reach it from outside, and what to do when they do not.
sidebar:
  order: 1.5
  label: Find your server
---

:::note[In development]
You cannot install [the apps](/docs/watch/apps/) yet. This page describes what is already built.
:::

The first time you open a kownip app, it looks for your server by itself. Tap the server's name and sign in. You can also
type the address at any time, for example `192.168.1.10:23976`.

## How the apps look for it

The app does the searching. Your server only listens and answers, so it does no work while nobody is looking for it.

| Way | Port | Works when |
|---|---|---|
| Bonjour (mDNS) | UDP `5353` | The server runs directly on the machine or with host networking. |
| A question on kownip's own port | UDP `23976` or `8080` | The device is in the same network, and Docker publishes the UDP port. |
| A look at each address in your network | TCP `23976` or `8080` | The device is in the same network. Nothing to set up. |

The app tries all three. If you gave kownip another HTTP port, the UDP port has the same number, and the app cannot guess it.
Set **Search port** in the admin portal to `23976`, and the app finds your server again.

## Docker

With Docker's own network, publish the port for UDP too:

```sh ins="-p 23976:23976/udp"
docker run -d --name kownip \
  -p 23976:23976 \
  -p 23976:23976/udp \
  ...
```

```yaml title="compose.yaml" ins={5}
services:
  kownip:
    ports:
      - "23976:23976"
      - "23976:23976/udp"
```

Bonjour does not pass through Docker's own network. The other two ways do its work. With `--network host` all three work, and
you need no `-p` lines.

:::caution
The UDP port is only for your home network. Do not forward it in your router.
:::

## At home and away

After you sign in, your server tells the app every way to reach it. The app keeps them and picks by itself:

1. the address in your home network,
2. your public address, when the first one does not answer.

To watch away from home, give your server a public address with HTTPS, for example with a reverse proxy, and enter it in the
admin portal. The apps do not sign in to a public address without HTTPS.

## What others can see

Anyone in your home network can see your server's name and address, as with a printer. They see nothing else until they
sign in. An app never joins a server by itself. Before it sends your sign-in to a saved address, it checks that your own server
answers there: in another network, the same address can be a different machine.

To stop your server from answering, turn off **Let apps find this server on the local network** in the admin portal, or set
`KOWNIP_LOCAL_DISCOVERY=false`. Apps can then still find it by looking at each address, and typing the address always works.

## The app does not find my server

- **Another network.** A guest network or another VLAN is separate from your server's network. Type the address, or let your router
  pass mDNS on between the two (often called mDNS repeater or reflector).
- **Permission.** On an iPhone or iPad, open Settings, then Privacy & Security, then Local Network, and turn kownip on.
- **Firewall.** Allow TCP and UDP `23976` from your home network on the machine that runs kownip.
- **Another port.** The app looks at each address only on `23976` and `8080`. With another port, set
  **Search port** in the admin portal to `23976`, or type the address with its port.
- **VPN.** Turn off a VPN on the phone and search again.
