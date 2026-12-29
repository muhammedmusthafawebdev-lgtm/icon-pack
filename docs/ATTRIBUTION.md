# Commit attribution

Commits made with Meta Muse keep the repository owner as the primary author
and credit Muse as co-author using GitHub's supported trailer:

```
Co-authored-by: meta-muse-ai[bot] <333466691+meta-muse-ai[bot]@users.noreply.github.com>
```

- `meta-muse-ai[bot]` is the bot account of the official Muse GitHub App
  (https://github.com/apps/meta-muse-ai), verified via the GitHub API
  (`GET /users/meta-muse-ai[bot]`, id `333466691`, type `Bot`).
- The `users.noreply.github.com` address is GitHub's own attribution address
  for that bot account, so GitHub links the co-author credit to the real app.
- A `.gitmessage` template in this repository includes the trailer.
- Note: the plain `meta-muse-ai` user account is an unofficial fan account,
  not affiliated with Meta, and is not used for attribution here.
