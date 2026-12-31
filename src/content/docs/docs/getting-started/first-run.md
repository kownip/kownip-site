---
title: First run
description: Create the admin account and sign in for the first time.
sidebar:
  order: 2
---

When kownip starts with an empty config folder, it has no users. The web app at `http://<host>:23976/app/`
opens on the first-run screen instead of the sign-in page.

1. **Create the administrator.** Pick a user name, the name other people see, and a password of at least 12 characters.
   The user name can hold small letters, numbers, dots, dashes and underscores. This account runs the server: it can add
   libraries, add people and change every setting.
2. **Start using it.** kownip signs you in straight away and opens the home screen. It stays empty until you
   [add a library](/docs/getting-started/add-library/).
3. **Find the admin portal.** It is at `http://<host>:23976/app/#/admin/`. In the web app, choose **System**. On a phone,
   it is under **More**.

The first-run screen closes as soon as the first account exists. An admin [adds everyone else](/docs/server/users/).

:::caution
Until you create the first account, anyone who can open the address can do it. Do this step before you make the server
reachable from the internet.
:::

:::tip
Passkeys work too, once your server has an HTTPS address with a name. See
[Passwords and passkeys](/docs/server/users/#passwords-and-passkeys).
:::
