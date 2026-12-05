# Installing Node.js

## Step 1: Visit the Official Website

Visit:

https://nodejs.org/

Download the **LTS (Long-Term Support)** version.

LTS versions are generally recommended for most developers.

## Step 2: Install Node.js

1. Open the downloaded installer.
2. Accept the license agreement.
3. Keep the default installation settings.
4. Click Next until installation is complete.
5. Finish the installation.

## Step 3: Verify Node.js Installation

Open VS Code.

Open the terminal:

`Terminal → New Terminal`

Run:

```bash
node -v
```

This displays your installed Node.js version.

Example:

```bash
v22.x.x
```

Your version may be different.

## Step 4: Verify npm Installation

Run:

```bash
npm -v
```

This displays your installed npm version.

## Step 5: Check Both Tools

```bash
node -v
npm -v
```

If both commands display version numbers, the installation was successful.

## Important Notes

- Node.js includes npm.
- You normally don't need to install npm separately.
- Restart VS Code or your terminal if commands aren't recognised immediately.
- Use an LTS version unless your project requires something different.

