#!/bin/bash
#v0.0.2

TOKEN=$1
BRANCH=$2
REMOTE=$3

expect <<EOF
set timeout 1
spawn sh -c "git fetch $REMOTE"
expect  "Username*"
send "$TOKEN\r"
expect "Password*"
send "\r"
sleep 3
expect eof
spawn sh -c "git reset --hard $REMOTE/$BRANCH"
expect "*"
expect eof
EOF
