#!/bin/bash
#v0.0.3

#read -p "토큰명: " TOKEN
#read -p "브랜치명: " BRANCH
#read -p "리모트명(기본값: origin): " REMOTE
# 로컬 linux에 sshpass 설치 필요
# 원격 linux에 expect 설치 필요

function RUN_FETCH {
    cd html/$DIRECTORY
    . deploy-server.sh $TOKEN $BRANCH $REMOTE
}

function CONNECT_FOR_FILE {
  ssh -i $SSH_KEY $SSH_USER@$SERVER_IP <<EOF
      cd html/$DIRECTORY
      . deploy-server.sh $TOKEN $BRANCH $REMOTE
EOF
  RUN_FETCH
}

function CONNECT_FOR_NAME {
  expect <<EOF
  set timeout 1
  spawn sh -c "ssh $SSH_USER@$SERVER_IP -p22"
  expect "ubuntu@*"
  sleep 1
  send "$SSH_PASS\r"
  expect eof
EOF
  RUN_FETCH
}


CONFIG_FILE=$1
if [ -z $CONFIG_FILE ]
then
  CONFIG_FILE="deploy-local.config"
fi

. $CONFIG_FILE

if [ -z $TOKEN ] || [ -z $BRANCH ] || [ -z $REMOTE ] || [ -z $DIRECTORY ] || [ -z $SSH_KEY ] || [ -z $SSH_USER ] || [ -z $SERVER_IP ]
then
  echo "TOKEN,BRANCH,REMOTE,DIRECTORY,SSH_KEY,SSH_USER,SERVER_IP 모두 입력하세요!"
else
  if [ -z $REMOTE ]
  then
    REMOTE="origin"
  fi
  if [ $SSH_TYPE = "FILE" ]
  then
    ssh -i $SSH_KEY $SSH_USER@$SERVER_IP <<EOF
      cd html/$DIRECTORY
      . deploy-server.sh $TOKEN $BRANCH $REMOTE
EOF
  else
    sshpass -p $SSH_PASS ssh $SSH_USER@$SERVER_IP -p22 <<EOF
      cd html/$DIRECTORY
      . deploy-server.sh $TOKEN $BRANCH $REMOTE
EOF
  fi
fi