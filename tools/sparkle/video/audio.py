import subprocess,re,json,sys
def sil(f,d=0.5):
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=n=-40dB:d=%s'%d,'-f','null','-'],capture_output=True,text=True).stderr
    s=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)];e=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
    return list(zip(s,e))
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
TRIM='silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
for L in sys.argv[1:]:
    d='takes/%s/'%L;o='build/%s/'%L;subprocess.run(['mkdir','-p',o])
    g=max(sil(d+'ends.mp3'),key=lambda x:x[1]-x[0]);mid=(g[0]+g[1])/2
    def cut(a,b,out):
        args=['ffmpeg','-y','-v','error','-i',d+'ends.mp3','-ss','%.3f'%a]+(['-to','%.3f'%b] if b else [])+['-af',TRIM+',loudnorm=I=-16:TP=-1.5','-ar','44100','-ac','1',out]
        subprocess.run(args,check=True)
    cut(0,mid,o+'open.wav');cut(mid,None,o+'close.wav')
    subprocess.run(['ffmpeg','-y','-v','error','-i',d+'narration.mp3','-af','loudnorm=I=-16:TP=-1.5','-ar','44100','-ac','1',o+'body.wav'],check=True)
    LEAD=0.6;G1=0.9;G2=0.9;TAIL=2.2
    od,bd,cd=dur(o+'open.wav'),dur(o+'body.wav'),dur(o+'close.wav')
    T={'open':LEAD,'body':LEAD+od+G1,'close':LEAD+od+G1+bd+G2}
    T['total']=T['close']+cd+TAIL;T['open_end']=LEAD+od;T['body_end']=T['body']+bd
    subprocess.run(['ffmpeg','-y','-v','error','-f','lavfi','-t','%.3f'%T['total'],'-i','anullsrc=r=44100:cl=mono',
      '-i',o+'open.wav','-i',o+'body.wav','-i',o+'close.wav','-filter_complex',
      '[1]adelay=%d[a];[2]adelay=%d[b];[3]adelay=%d[c];[0][a][b][c]amix=inputs=4:normalize=0[m]'%(T['open']*1000,T['body']*1000,T['close']*1000),
      '-map','[m]','-c:a','pcm_s16le',o+'audio.wav'],check=True)
    json.dump(T,open(o+'times.json','w'),indent=1);print(L,{k:round(v,2) for k,v in T.items()})
