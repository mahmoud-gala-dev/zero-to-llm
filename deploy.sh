#!/bin/bash
set -e
cd ~/ztl
npm run build >/tmp/build.log 2>&1 || { tail -20 /tmp/build.log; exit 1; }
rm -rf /tmp/ghp && cp -r dist /tmp/ghp && cd /tmp/ghp && touch .nojekyll
git init -q -b gh-pages
git add -A
git -c user.email=agent@instinct.local -c user.name="Instinct Agent" commit -q -m "Deploy Zero to LLM build $(date -u +%H:%M:%S)"
GIT_ASKPASS=/tmp/askpass.sh GIT_TERMINAL_PROMPT=0 git push -q --force https://x-access-token@github.com/mahmoud-gala-dev/zero-to-llm.git HEAD:refs/heads/gh-pages
echo deployed
