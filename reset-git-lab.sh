#!/usr/bin/env bash
# Membersihkan jejak akun Git/GitHub di komputer lab bersama.
# Jalankan di Git Bash SEBELUM mulai dan SESUDAH selesai praktik:
#   bash reset-git-lab.sh
# Yang dihapus: nama/email global Git dan login GitHub yang tersimpan
# di Windows Credential Manager. File & folder project TIDAK disentuh.

echo "== Reset akun Git di komputer ini =="

# 1. Hapus identitas global (punya siswa sebelumnya)
git config --global --unset-all user.name  2>/dev/null
git config --global --unset-all user.email 2>/dev/null
echo "[ok] Nama & email global Git dikosongkan"

# 2. Minta Git lupa login github.com
printf "protocol=https\nhost=github.com\n\n" | git credential reject 2>/dev/null

# 3. Hapus semua kredensial GitHub dari Windows Credential Manager
targets=$(MSYS_NO_PATHCONV=1 cmdkey.exe /list 2>/dev/null \
  | grep -io 'git:https://[^ ]*github\.com[^ ]*' | tr -d '\r' | sort -u)
count=0
for t in $targets; do
  MSYS_NO_PATHCONV=1 cmdkey.exe /delete:"$t" >/dev/null 2>&1 && count=$((count + 1))
done
echo "[ok] $count login GitHub tersimpan dihapus"

echo
echo "Selesai. Jangan lupa LOGOUT dari github.com di browser!"
