const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const title = document.getElementById('title');

// Playlist: reemplaza las URLs por mp3 válidos o locales
const playlist = [
  {src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', title:'Track 1'},
  {src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', title:'Track 2'},
  {src:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', title:'Track 3'}
];
let idx = 0;
function cargar(){
  audio.src = playlist[idx].src;
  title.textContent = playlist[idx].title;
}
cargar();
playBtn.addEventListener('click', ()=>{
  if(audio.paused){ audio.play(); playBtn.textContent='⏸'; } else { audio.pause(); playBtn.textContent='▶'; }
});
nextBtn.addEventListener('click', ()=>{ idx=(idx+1)%playlist.length; cargar(); audio.play(); playBtn.textContent='⏸'; });
prevBtn.addEventListener('click', ()=>{ idx=(idx-1+playlist.length)%playlist.length; cargar(); audio.play(); playBtn.textContent='⏸'; });
audio.addEventListener('timeupdate', ()=> {
  const percent = (audio.currentTime / audio.duration) * 100 || 0;
  progress.value = percent;
});
progress.addEventListener('input', ()=> {
  if(audio.duration) audio.currentTime = (progress.value/100) * audio.duration;
});
audio.addEventListener('ended', ()=> nextBtn.click());
