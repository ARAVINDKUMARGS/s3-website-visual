'use strict';
const URL_ = 'http://BUCKET-NAME.s3-website.ap-south-1.amazonaws.com';
const CLI = `aws --version
aws configure        # key ID, secret, ap-south-1, json
cd path/to/website
aws s3 sync . s3://BUCKET-NAME --acl public-read --exclude ".git/*"
# sync skips unchanged files. To re-apply the ACL to every file:
aws s3 cp . s3://BUCKET-NAME --recursive --acl public-read --exclude ".git/*"`;
// title, subtitle, plain words, technical, commands, watch
const STEPS = [
['Bucket setup','Rent and prepare the shop','AravindKumar rents a shop, lifts the main shutter and writes down its address.','Create a globally unique bucket in ap-south-1. Object Ownership: ACLs enabled, Bucket owner preferred. Untick Block all public access and acknowledge the warning. Then Properties → Static website hosting → Enable, with index.html and error.html. Do not add a bucket policy.',`Console → S3 → Create bucket\nWebsite endpoint: ${URL_}`,'The teal shop appears with its shutter up and its address below.'],
['S3 Console','Carry items in by hand','He walks in and places the items on the shelves. They are still private.','Open the bucket → Upload → Add files (index.html, error.html) → Add folder (css, js) → Upload.','No commands needed.','Pages travel along the upload path into the shop.'],
['CMD','Deliver with one command','His Windows terminal delivers everything and puts a public sticker on each item it uploads.','Install AWS CLI v2. Use an IAM user key, never root keys. It needs s3:ListBucket, s3:PutObject and s3:PutObjectAcl on this bucket.',CLI,'A key shows his credentials travelling with the delivery.'],
['Git Bash','Same delivery, other door','The same commands work in Git Bash, then he checks the shelves.','Run the CMD commands in Git Bash, then list every object.',CLI+'\naws s3 ls s3://BUCKET-NAME --recursive','The Git Bash counter lights up.'],
['WinSCP','Drag and drop delivery','He drags items from his computer straight onto the shop shelves.','New Site → File protocol: Amazon S3 → Access Key ID and Secret Access Key → Login → open the bucket → drag and drop. Select the files → Properties → give Everyone (Others) Read.','No commands needed.','The WinSCP counter lights up. Uploads use the same path.'],
['Public access with ACL','Put stickers on the items','Without a public sticker, a visitor is turned away. With it, they can look.','Console → select all files and folders → Actions → Make public using ACL. Private objects return 403. A re-uploaded file gets a fresh ACL, so apply public-read again.','aws s3 cp . s3://BUCKET-NAME --recursive --acl public-read --exclude ".git/*"','Envelopes ask for pages, locks check stickers, green ticks succeed and red crosses show private files.'],
['Common errors','Find what is blocking visitors','When a visitor cannot get in, check the shutter, the stickers and the address.','Match the message below to its fix.','aws s3 ls s3://BUCKET-NAME --recursive\naws configure list','A magnifying glass inspects the shop.'],
['Complete workflow','From home to visitor','Home, delivery, shop, sticker, address, customer. The shop is open.','Home computer → upload tool → internet → S3 bucket → public-read ACL → website endpoint → visitor browser.',URL_,'Follow the numbers 1 to 7 while everything moves together.']];
const ERRORS = [
['403 Access Denied','Apply public-read to the file and check Block Public Access. A missing file can also show 403 to the public.'],
['404 NoSuchKey','Check the file name, letter case and folder. index.html belongs at the bucket root.'],
['NoSuchWebsiteConfiguration','Enable Static website hosting in Properties.'],
['AccessControlListNotSupported','Permissions → Object Ownership → ACLs enabled, Bucket owner preferred.'],
['Make public using ACL is greyed out','Enable ACLs and select at least one item.'],
['Still blocked: account-level Block Public Access','S3 → Block Public Access settings for this account. Changing it affects all buckets, so ask the account owner. An organization policy may also block it.'],
['Page downloads instead of opening','Set Content-Type metadata (text/html, text/css, text/javascript), then apply public-read again.'],
['AWS CLI: Unable to locate credentials','Run aws configure, then aws sts get-caller-identity.']];
const SAFE = 'Upload only public website files. Never put access keys or private data in the bucket or project. The website endpoint is HTTP only; use CloudFront for HTTPS. AWS recommends keeping ACLs disabled for most uses, so this method is for learning.';
const LEGEND = ['📄 File upload','🔑 AWS credentials','✉️ HTTP request','✅ Page loaded','❌ 403 blocked','🔒 ACL check','🔍 Troubleshooting'];

const text = (x,y,s,c='') => `<text class="${c}" x="${x}" y="${y}">${s}</text>`;
const rect = (x,y,w,h,c='box',id='') => `<rect ${id && `id="${id}"`} class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`;
const layer = (from,body) => `<g data-s="${from}">${body}</g>`;
const path = (id,d,c='') => `<path id="${id}" class="path ${c}" d="${d}"/>`;
const mover = (p,icon,steps,delay=0) => `<g data-only="${steps}"><text class="icon" opacity="0">${icon}<set attributeName="opacity" to="1" begin="${delay}s"/><animateMotion dur="3s" begin="${delay}s" repeatCount="indefinite"><mpath href="#${p}"/></animateMotion></text></g>`;
const item = (x,y,w,h,a,b) => rect(x,y,w,h)+text(x+w/2,y+h/2,a,'big')+text(x+w/2,y+h/2+22,b);
const sticker = (x,y) => rect(x-44,y-12,88,23,'tag')+text(x,y+4,'public-read');

function draw(){
  return layer(1,
    rect(20,235,170,120)+text(105,275,'💻','icon')+text(105,315,'AravindKumar’s')+text(105,336,'home computer')+
    `<path class="shop" d="M560 130 L720 55 L880 130 V480 H560 Z"/>`+text(720,112,'S3 bucket: the shop','big')+
    rect(585,135,270,30,'tag')+text(720,156,'Shutter up: Block Public Access off')+
    rect(400,515,640,62,'tag')+text(720,539,'Shop address (website endpoint, HTTP only)','big')+text(720,564,URL_))+
  layer(2,
    path('up','M190 265 C300 130 450 150 585 240')+
    rect(225,200,170,230)+text(310,226,'Upload counter','big')+
    ['S3 Console','CMD','Git Bash','WinSCP'].map((n,i)=>layer(i+2,rect(240,240+i*45,140,36,'box','tool'+(i+2))+text(310,264+i*45,n))).join('')+
    `<ellipse class="box" cx="475" cy="190" rx="60" ry="32"/>`+text(475,196,'Internet')+
    item(590,185,260,120,'index.html','the front window')+item(590,320,125,80,'error.html','sorry board')+
    item(725,320,125,80,'css/','styles')+item(725,410,125,60,'js/','scripts'))+
  layer(3,path('key','M190 320 C270 490 470 480 585 440','gold'))+
  layer(6,
    sticker(720,285)+sticker(652,394)+sticker(787,394)+sticker(787,466)+
    rect(925,220,160,140)+text(1005,265,'🌐','icon')+text(1005,305,'Visitor’s')+text(1005,327,'browser')+
    path('req','M990 220 C970 100 900 150 855 240','gold')+path('res','M855 265 C900 250 900 340 925 340')+
    path('deny','M855 370 C900 500 990 480 1000 360')+path('lock','M875 215 v100'))+
  layer(7,path('look','M600 205 C900 130 900 450 650 450 C520 420 530 250 600 205'))+
  layer(8,[[105,215],[310,180],[475,140],[590,95],[875,190],[420,515],[1005,200]].map(([x,y],i)=>
    `<circle class="tag" cx="${x}" cy="${y}" r="15"/>`+text(x,y+5,i+1)).join(''))+
  text(300,605,'Public files only. No keys or private data. ACLs are for learning.')+
  mover('up','📄','2,3,4,5,8')+mover('up','📄','2,3,4,5,8',1.5)+mover('key','🔑','3,4,5')+
  mover('req','✉️','6,7,8')+mover('lock','🔒','6,8')+mover('res','✅','6,8',1)+
  mover('deny','❌','6,7')+mover('look','🔍','7');
}

const $ = id => document.getElementById(id);
const svg = $('svg'), still = matchMedia('(prefers-reduced-motion: reduce)');
let current = 1, shown = 0, timer = null;

function show(n){
  current = Math.min(Math.max(n,1),STEPS.length);
  svg.innerHTML = draw();
  svg.querySelectorAll('[data-s]').forEach(g=>{
    const s = +g.dataset.s;
    g.classList.toggle('hide', s>current);
    g.classList.toggle('new', s===current && current!==shown);
  });
  svg.querySelectorAll('[data-only]').forEach(g=>{ if(!g.dataset.only.split(',').includes(String(current))) g.remove(); });
  $('tool'+current)?.classList.add('on');
  svg.setCurrentTime(still.matches ? 2 : 0);
  still.matches ? svg.pauseAnimations() : svg.unpauseAnimations();
  shown = current;
  [...$('steps').children].forEach((b,i)=>{
    if(i+1===current){ b.setAttribute('aria-current','step'); if(innerWidth<=800) $('steps').scrollLeft = b.offsetLeft-$('steps').offsetLeft; }
    else b.removeAttribute('aria-current');
  });
  const [t,,plain,tech,cmd,watch] = STEPS[current-1];
  $('card').innerHTML = `<h2>${current}. ${t}</h2><h3>In plain words</h3><p>${plain}</p><h3>Technical explanation</h3><p>${tech}</p>`+
    (current===7 ? `<dl>${ERRORS.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : '')+
    `<h3>Commands</h3><pre>${cmd}</pre><h3>Watch the picture</h3><p>${watch}</p><p class="safe">${SAFE}</p>`;
  $('prev').disabled = current===1;
  $('next').disabled = current===STEPS.length;
}
function stop(){ clearInterval(timer); timer=null; $('play').textContent='Auto-play'; $('play').setAttribute('aria-pressed','false'); }

STEPS.forEach(([t,sub],i)=>{
  const b = document.createElement('button');
  b.innerHTML = `${i+1}. ${t}<small>${sub}</small>`;
  b.onclick = ()=>{ stop(); show(i+1); };
  $('steps').append(b);
});
$('legend').innerHTML = LEGEND.map(l=>`<li>${l}</li>`).join('');
$('prev').onclick = ()=>{ stop(); show(current-1); };
$('next').onclick = ()=>{ stop(); show(current+1); };
$('reset').onclick = ()=>{ stop(); shown=0; show(1); };
$('play').onclick = ()=>{
  if(timer) return stop();
  $('play').textContent='Pause'; $('play').setAttribute('aria-pressed','true');
  timer = setInterval(()=>show(current % STEPS.length + 1),5000);
};
$('theme').onclick = ()=>{ const d=document.documentElement.dataset; d.theme = d.theme==='dark'?'light':'dark'; };
show(1);
