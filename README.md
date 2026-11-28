# Text2Shop

## Have you ever gotten a shopping list sent as a text message, where you can't check the items off and can't reorder them?

This lightweight self-hosted app allows you to transform those messages into a functional shopping list!

Shopping list items must be separated by commas and/or new lines. You can also add items, or paste in more text to add on to the same list.

This app is unpolished, but your list survives on refreshes and tab closures.

### Example Inputs

Comma separated
```text
oregano, eggs, milk
```
 
New lines
```text
Cheese
Salami
Bread
```

Both
```text
Milk, ground meat, parmesan
Lasagna noodles
```

## Quickstart

1. Copy the environment file and populate it with your variables. (Only necessary if you are already using traefik as a reverse proxy).

```bash
cp example.env .env
```

2. Start the container.

```bash
docker compose up -d
```

That's it! You will be able to immediately access your container at your configured URL.

## GitHub Pages

The app is a static Vite build, so it can also be hosted on GitHub Pages without a server. Pushing to `develop` runs the `Deploy to GitHub Pages` workflow and publishes the site. The Docker deployment above is unaffected; both deployments use the same build.

Enable Pages once per repository and set its source to GitHub Actions:

```bash
gh api --method POST repos/mousses-xyz/Text2Shop/pages -f build_type=workflow
```

If Pages has already been enabled, update it instead:

```bash
gh api --method PUT repos/mousses-xyz/Text2Shop/pages -f build_type=workflow
```

The site will be published at <https://mousses-xyz.github.io/Text2Shop/>.
