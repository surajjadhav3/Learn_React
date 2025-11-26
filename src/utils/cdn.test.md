# Cloudinary URL Generation Test

Based on your actual URL:
`https://res.cloudinary.com/djgkvbpm1/image/upload/v1764166225/image_01_vndwey.jpg`

## Current Implementation

The `cdn()` function generates:
- Without version: `https://res.cloudinary.com/djgkvbpm1/image/upload/w_800,q_auto,f_auto/albums/baby-maternity/image_01_vndwey`
- With version: `https://res.cloudinary.com/djgkvbpm1/image/upload/v1764166225/w_800,q_auto,f_auto/albums/baby-maternity/image_01_vndwey`

## Issue

Your actual URL shows the public ID as `image_01_vndwey` (no folder), but constants.ts uses `albums/baby-maternity/image_01_vndwey`.

## Solution

You need to verify the actual public ID format in Cloudinary:
1. If public ID is just `image_01_vndwey` → Update constants.ts to remove folder path
2. If public ID is `albums/baby-maternity/image_01_vndwey` → The cdn() function should work correctly

