---
title: Users and sign-in
description: Accounts, sign-in methods, and who sees which library.
sidebar:
  order: 3
---

Give each person an account of their own. Everyone then has their own watch progress, preferences and libraries.

## Add a person

1. In the admin portal, go to **Users** and choose **Add user**.
2. Type a user name, the name other people see, and a password of at least 12 characters. The user name cannot change later.
3. Choose the libraries the person may open. **Without a library, they see nothing.**
4. Save, and give them the address of your server, their user name and the password.

They can change the password under **Preferences**, **Sign-in & security**.

## Admins

An admin can change every setting, sees every library and can add people. Turn on **Admin** when you add the user, or use
the menu of a person on the **Users** page. The same menu has **Reset password**, and **Disable** to stop someone from
signing in without deleting the account.

## Let someone in without a password

Open the person on the **Users** page, choose the **Sign-in** tab and make a sign-in link. It works once, for 1 hour, 24
hours or 7 days, and is shown to you once. A new link cancels the old one. It is a good way to let someone add a passkey.

## Passwords and passkeys

A passkey signs you in with your fingerprint, your face or a security key. To add one, go to **Preferences**,
**Sign-in & security**, **Passkeys**.

Passkeys need an address with a name and HTTPS, such as `https://media.example.com`. They do not work on an IP address.
Set the address under **Networking**, **Public URL**.

An admin chooses what is allowed under **Security**, **Sign-in**: passwords, passkeys or both. One always stays on. To turn
passwords off, first add a passkey to your own account.

## Sign in a TV or another device

1. On the device, enter the address of your server. The device shows a code of six digits.
2. On a phone or computer where you are signed in, go to **Preferences**, **Sign-in & security**, **Sign in a device**.
3. Type the code and approve it.

The code works for 10 minutes. Approve only a device that you started yourself.

## Use your own identity provider

kownip works with any OpenID Connect provider, for example Pocket ID, Authelia, Authentik or Keycloak. You need a
**Public URL** first.

1. In the admin portal, go to **Security**, **Sign-in**, **Sign-in providers** and add one.
2. Type a label for the button, the issuer URL, the client ID and, if your provider gave you one, the client secret. Save.
3. Copy the **Redirect URI** that kownip shows into your provider.
4. Choose **Test connection**, then turn the provider on.

Choose what happens when someone without a kownip account signs in this way:

| Choice | What happens |
|---|---|
| Refuse | Only people who linked their account can sign in. |
| Wait for approval | You approve the person on the **Users** page. |
| Allow all | kownip makes an account. |

kownip never matches people by email address. A person who already has an account links it under **Preferences**,
**Sign-in & security**, **Linked accounts**.

## Sign in to other apps with kownip

kownip can also be the identity provider for your other apps. An admin adds them under **Security**, **Apps**. This needs
an HTTPS public URL.

## How long a sign-in lasts

You stay signed in for 30 days after you last used kownip, and for 90 days at most. To change this, see
`KOWNIP_ACCOUNTS_SESSION_TTL` and `KOWNIP_ACCOUNTS_SESSION_MAX_AGE` in the
[settings reference](/docs/configuration/settings/#sign-in).
