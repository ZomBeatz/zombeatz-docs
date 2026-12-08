---
description: "Use Zomello in another language, or translate it into yours with a language file."
---
# Languages

Zomello comes in **English** and **Italian**, and anyone can add another language. New in version 0.6.2.

## Pick a language

Zomello follows your device's language. To choose one yourself, look for the **globe**: it's on the first screen of the welcome guide and at the top of **Settings**.

Is Zomello in a language you can't read? The globe always has the English word **Language** next to it, and **Same as this device** in the list is written in your device's language when Zomello has it, otherwise in English.

- Each phone, tablet and computer has its own language, so two people can share a board in different ones.
- What you type (boards, buckets, cards) stays as you typed it.
- Typing dates in words ("next friday") works in English only.

## Get a new language

Every language comes with the app, so [update Zomello](./installing) to get the newest ones.

Is it on GitHub but not in your Zomello yet?

1. Open its file in the [languages folder](https://github.com/ZomBeatz/Zomello/tree/main/src/locales) (`it.json` is Italian) and press **Download raw file**.
2. In Zomello, go to **Settings > Appearance**, press **Add or translate…**, then **Add a language file**, and pick it.

Once an update includes the language, press **Remove** in the same place to use the built-in one.

## Translate Zomello

A language is one file with Zomello's texts in it. You don't need to know how to code.

You can do it all in the [online demo](https://zombeatz.github.io/Zomello/) too, without installing anything.

1. Go to **Settings > Appearance** and press **Add or translate…** next to Language.
2. Press **Save a file to translate**. You get a file with every text in Zomello.
3. Open it in a text editor and fill in the top: the language's name, its short code, and your name if you want credit.

   ```json
   "language": "Español",
   "code": "es",
   "by": "Alex",
   ```

4. Write each translation between the empty quotes on the right. Leave the English on the left as it is.

   ```json
   "Add card": "Añadir tarjeta",
   "Deleted “{title}”": "Se eliminó “{title}”",
   ```

5. Press **Add a language file** and pick your file to see it in Zomello.

You can do a little at a time: anything left blank shows in English. Add the file again whenever you've done more.

::: tip Good to know
- **Keep words in curly brackets**, like `{title}`, exactly as they are. Zomello puts a name or number there. You can move them to another place in the sentence.
- **To use quotes in a translation**, type “ ” or put a backslash first: `\"`.
- **To correct a language**, switch to it first, then save the file. It comes with what's already translated.
:::

### Languages with more than one plural

Some languages, like Polish, count 2 cards and 5 cards differently. Add an extra line with `|few` or `|many` after the English text:

```json
"cards": "kart",
"cards|few": "karty",
```

Most languages don't need this.

## Share your translation

Email the file to info@zombeatzmedia.com or open an issue on [GitHub](https://github.com/ZomBeatz/Zomello/issues), and it can come with Zomello for everyone. If you use GitHub, you can also send a pull request that adds it to `src/locales/`, named after its code (`es.json`).

Languages written left to right work best. Right-to-left languages, like Arabic and Hebrew, can be added, but the layout doesn't flip for them yet.
