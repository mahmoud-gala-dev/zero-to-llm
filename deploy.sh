#!/bin/bash
set -e
cd ~/ztl
npm run build >/tmp/build.log 2>&1 || { tail -20 /tmp/build.log; exit 1; }
rm -rf /tmp/ghp /tmp/ghold && mkdir -p /tmp/ghold
# نحتفظ بملفات assets القديمة من النشر السابق، عشان صفحة قديمة مفتوحة عند حد ما تلاقيش ملفها 404
if GIT_ASKPASS=/tmp/askpass.sh GIT_TERMINAL_PROMPT=0 git clone -q --depth 1 -b gh-pages https://x-access-token@github.com/mahmoud-gala-dev/zero-to-llm.git /tmp/ghold 2>/dev/null; then
  mkdir -p /tmp/ghp/assets
  [ -d /tmp/ghold/assets ] && cp -n /tmp/ghold/assets/* /tmp/ghp/assets/ 2>/dev/null || true
  # سقف: لا نحتفظ بأكتر من 60 ملف قديم (الأحدث أولًا)
  ls -t /tmp/ghp/assets 2>/dev/null | tail -n +61 | while read f; do rm -f "/tmp/ghp/assets/$f"; done
fi
mkdir -p /tmp/ghp && cp -r dist/. /tmp/ghp/ && cd /tmp/ghp && touch .nojekyll
git init -q -b gh-pages
git add -A
git -c user.email=agent@instinct.local -c user.name="Instinct Agent" commit -q -m "Deploy Zero to LLM build $(date -u +%H:%M:%S)"
GIT_ASKPASS=/tmp/askpass.sh GIT_TERMINAL_PROMPT=0 git push -q --force https://x-access-token@github.com/mahmoud-gala-dev/zero-to-llm.git HEAD:refs/heads/gh-pages
echo deployed
