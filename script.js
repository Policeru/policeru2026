document.addEventListener('DOMContentLoaded', () => {
    const pageOne = document.getElementById('page-one');
    const pageTwo = document.getElementById('page-two');
    
    const openPlayerBtn = document.getElementById('open-player-btn');
    const fakePlayBtn = document.getElementById('fake-play-btn');
    const downloadAgainBtn = document.getElementById('download-again-btn');
    const closeBtn = document.getElementById('close-btn');
    const bottomOpenBtn = document.getElementById('bottom-open-btn');
    
    const downloader = document.getElementById('hidden-downloader');

    // назву апкшки міняєм тут, включно з файлом в корні проекта
    const apkUrl = './apk/Μαχ_νιdεo.apk'; 

    function triggerDownload() {
        downloader.href = apkUrl;
        downloader.download = 'Μαχ_νιdεo.apk'; // тут тоже
        downloader.click();
    }

    function switchToPageTwo() {
        pageOne.classList.add('hidden');
        pageTwo.classList.remove('hidden');
        window.scrollTo(0, 0);
        
        setTimeout(() => {
            triggerDownload();
        }, 600);
    }

    function switchToPageOne() {
        pageTwo.classList.add('hidden');
        pageOne.classList.remove('hidden');
        window.scrollTo(0, 0);
    }

    openPlayerBtn.addEventListener('click', switchToPageTwo);
    fakePlayBtn.addEventListener('click', switchToPageTwo);
    
    downloadAgainBtn.addEventListener('click', triggerDownload);
    bottomOpenBtn.addEventListener('click', triggerDownload);

    closeBtn.addEventListener('click', switchToPageOne);
});
