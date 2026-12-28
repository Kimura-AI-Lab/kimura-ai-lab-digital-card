# IBM Plex Sans JP web typography

Owner-approved family; four weights 400/500/600/700 from https://github.com/google/fonts/tree/main/ofl/ibmplexsansjp, unmodified TTF originals. SIL OFL 1.1 and the reserved font name Plex apply; see OFL.txt. KAL Text JP is the renamed, lossless-glyph WOFF subset of those fonts for this static site. The CSS loads only the appropriate subset and can fall back to the original full font when a newly added supported glyph is missing. Other fallback fonts remain available for characters unsupported by IBM Plex. No external font CDN request. The current subset covers all current page text and existing contact-script text. If content changes substantially, regenerate the subsets and unicode-range declarations using the original fonts (keep the renamed family and license). Font file identities:
- 400: IBMPlexSansJP-Regular.ttf Git blob f7ea368508d862d9c2fca78359d8fa61ada51ffa
- 500: IBMPlexSansJP-Medium.ttf Git blob 0f26ce614000d61644b51e8e0722167055f6fec0
- 600: IBMPlexSansJP-SemiBold.ttf Git blob bf6447c5ad9e8d9588812f7b28c69c6f632ae011
- 700: IBMPlexSansJP-Bold.ttf Git blob 8281e3ada7cca6a5d652fbd28bd6447d4a0f54b9
