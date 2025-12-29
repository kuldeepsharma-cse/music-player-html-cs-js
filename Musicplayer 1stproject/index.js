
let songIndex=0;
let audioElement=new Audio('music/1.mp3');
let myProgressBar = document.getElementsByClassName('songProgress');
let songItems = Array.from(document.getElementsByClassName('songs'));
let masterPlay = document.getElementById('songPlay');
let currentsong=document.getElementById('currentSong');


let songs= [

    {songName: "Alan Walker-Alone", filePath: "music/1.mp3", coverPath: "covers/c1.png"},
    {songName: "Avici-The Nights", filePath: "music/10.mp3", coverPath: "covers/c10.png"},
    {songName: "Alan Walker-Darkside", filePath: "music/2.mp3", coverPath: "covers/c2.png"},

    {songName: "Alan Walker-Faded", filePath: "music/3.mp3", coverPath: "covers/c3.png"},
    {songName: "Alan Walker-Sing Me to sleep", filePath: "music/4.mp3", coverPath: "covers/c4.png"},
    {songName: "Alan Walker-The Spectre", filePath: "music/5.mp3", coverPath: "covers/c5.png"},
    {songName: "Alan Walker-Ignite", filePath: "music/6.mp3", coverPath: "covers/c6.png"},
    {songName: "Let me down slowly", filePath: "music/7.mp3", coverPath: "covers/c7.png"},
    {songName: "Arabian Trap", filePath: "music/8.mp3", coverPath: "covers/c8.png"},
    {songName: "Boro ", filePath: "music/9.mp3", coverPath: "covers/c9.png"},
   
]


// songItems.forEach((element, i)=>{ 

//     element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
//     element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
// })


Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        songIndex = parseInt(e.target.id);
        audioElement.src = `music/${songIndex+1}.mp3`;
        currentsong.innerText=`listening to : ${songs[songIndex].songName}`;
        audioElement.play();
    })
})

Array.from(document.getElementsByClassName('songname')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        songIndex = parseInt(e.target.id);
        audioElement.src = `music/${songIndex+1}.mp3`;
        currentsong.innerText=`listening to : ${songs[songIndex].songName}`;
        audioElement.play();
    })
})







masterPlay.addEventListener('click', ()=>{
    currentsong.innerText=`listening to : ${songs[songIndex].songName}`;
    if(audioElement.paused ){
        audioElement.play();
    }
    else{
        audioElement.pause();
    }
    
    
})






document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex>=9){
        songIndex = 0
    }
    else{
        songIndex += 1;
    }
    audioElement.src = `music/${songIndex+1}.mp3`;
  
    audioElement.play();
    currentsong.innerText=`listening to : ${songs[songIndex].songName}`;

})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = `music/${songIndex+1}.mp3`;
    currentsong.innerText=`listening to : ${songs[songIndex].songName}`;
    audioElement.play();
})