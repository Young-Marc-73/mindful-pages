# December 15 product release

| Website page | Customer receives | Release |
| --- | --- | --- |
| /chathistoryminer | Free skill ZIP and a three-conversation fictional demo | Available independently of checkout |
| /ai-workforce-builder | Customer package with installation guide, manual, quick reference and installable skill | 0.5.0 |
| /challenge | Challenge workflow included in the Strategic Thinking System | 2.4.0 |
| /strategic-thinking | Strategic Thinking and Challenge in one download | 2.4.0 |

The two paid products each cost USD 49 once. Use a separate Stripe product and Price ID for each. The existing signed webhook serves both. The private seller kit contains the two customer packages, their uploader, and the account setup instructions. Only the free Miner ZIP belongs in public/downloads.

## Release verification

1. Run `npm ci`, `npm run test:commerce` and `npm run build`.
2. Check the three homepage links, photo-guide banner, Miner sample review, and free ZIP. Check the product terms and the closed checkout message on both paid pages.
3. Use the private kit to verify both files locally and upload them to the site's private paid-downloads store. Keep earlier version keys available for previous purchasers.
4. Use a deploy preview and Stripe test settings to exercise a paid checkout, restricted single-use reviewer redemption, download, and webhook retry for each product. Confirm that the ZIP contains only the sandbox fixture in test mode. Keep reviewer codes private.
5. In production, configure each product's verified Stripe product and price IDs and approved release in Functions settings. Enable sales only after Marc completes account setup and authorizes activation, on or after December 15, 2026 in New York. Redeploy for environment changes. Inspect both product status endpoints before announcing sales.

The downloadable Miner and fictional demo work independently. Public plugin distribution requires its own hosting and review.
