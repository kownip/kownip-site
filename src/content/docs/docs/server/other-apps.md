---
title: Other apps
description: Share your libraries with Jellyfin, Emby, Kodi, Plex, Infuse and others.
sidebar:
  order: 6
---

Other apps can play what is in your kownip libraries. Everything here is read-only and off by default. An admin turns it on
in the admin portal: go to **Library**, open its settings, and choose the **Sharing** tab.

| You use | Use this |
|---|---|
| Infuse or Plezy | [Jellyfin apps](#jellyfin-apps) |
| VLC, Kodi, Infuse, or Finder on a Mac | [WebDAV](#webdav) |
| A Jellyfin, Emby or Kodi library | [`.strm` files](#strm-files) |
| Plex, or anything that needs real files | [Local mount](#local-mount) |

## Make an access key

WebDAV, `.strm` files and the local mount need an access key.

1. Go to **Security**, **Access keys**, and choose **New access key**.
2. Give it a name, and choose the user it acts as. The app sees what that user may see.
3. Copy the secret. kownip shows it once.

To shut an app out, revoke its key. It stops at once.

## Jellyfin apps

Apps made for a Jellyfin server can sign in to kownip.

1. Publish the port when you start the container: add `-p 8096:8096`.
2. Turn on **Jellyfin apps** in the **Sharing** tab.
3. In the app, add a Jellyfin server at `http://<host>:8096`. Sign in with your kownip user name and password.

This port has no HTTPS. Use it on your home network only.

## WebDAV

1. Turn on WebDAV in the **Sharing** tab.
2. In the app, add a WebDAV server with the address `https://<your server>/dav/library/`.
3. Type any user name. The password is the secret of your access key.

Use HTTPS. Over plain HTTP, others on the network can read the secret.

## `.strm` files

A `.strm` file is a small text file with a link in it. The other media server reads the link and plays the title through
kownip.

1. Make an empty folder that both kownip and the other server can reach. It must not be inside a library or the config
   folder. In Docker, mount it into both containers.
2. In the **Sharing** tab, turn on the export, and set the folder and the access key.
3. Set **Base URL** to the address at which the other server reaches kownip. If it is empty, kownip uses the public URL.
4. Under **Files**, choose **All files**. The default writes only the files that kownip streams on demand.
5. Add the folder as a library in the other server.

kownip updates the folder a few seconds after a change.

## Local mount

The local mount shows your libraries as a read-only folder on the machine that runs kownip. Choose an empty folder outside
your libraries and the config folder, and an access key. The folder must belong to the user kownip runs as.

**On Linux** it needs FUSE. In Docker, start the container with these options:

```sh ins="--device /dev/fuse --cap-add SYS_ADMIN"
docker run -d --name kownip --device /dev/fuse --cap-add SYS_ADMIN \
  ...
```

`SYS_ADMIN` gives the container more rights on your machine, so add it only if you use the mount.

:::note
In Docker the folder is inside the container. How to show it to the host or to another container is not written here yet.
:::

**On a Mac** without Docker, also turn on the NFS export in the same place.

The NFS export answers only on the machine itself (`127.0.0.1`, port `11111`). Other computers cannot connect to it.
