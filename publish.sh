#!/bin/bash
# 블로그 발행: ~/blog/content/posts/*.md 수정 후 실행
cd ~/blog && hugo --minify -d /var/www/blog && echo Published.
