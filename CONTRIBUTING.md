# Contributing

Thanks for helping improve Sree Works.

## Before making changes

1. Fork the repository or create a feature branch.
2. Keep changes focused and use descriptive commit messages.
3. Preserve the static, dependency-free setup unless a dependency is genuinely needed.
4. Do not commit credentials, private customer information, or real payment details.

## Validate your changes

From the repository root, run:

```bash
python tests/validate_project.py
```

Then open the site through a local server and test the affected pages in a browser. Check responsive layouts, image loading, cart/wishlist behavior, and the developer console.

## Pull requests

Include a concise summary of the change, the reason for it, and the checks performed. If the UI changes, screenshots are helpful.
