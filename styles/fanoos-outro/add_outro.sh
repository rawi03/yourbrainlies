#!/bin/sh
# add_outro.sh in.mp4 out.mp4 — appends the 2 s Fanoos end card (default for every @fanoos.qasas reel)
ffmpeg -y -loglevel error -i "$1" -i /home/claude/shared/outro/outro.mp4 -filter_complex "[0:v]fps=30,format=yuv420p,setsar=1[a];[1:v]fps=30,format=yuv420p,setsar=1[b];[0:a]aresample=44100,aformat=channel_layouts=stereo[c];[1:a]aresample=44100,aformat=channel_layouts=stereo[d];[a][c][b][d]concat=n=2:v=1:a=1[v][au]" -map "[v]" -map "[au]" -c:v libx264 -crf 17 -preset medium -c:a aac -b:a 192k -movflags +faststart "$2"
