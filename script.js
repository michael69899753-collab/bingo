let copyText = document.querySelector("#contract-box-container");
let input = copyText.querySelector(".contract-address");
let copyBtn = document.querySelector(".copy-text");

//copyText.querySelector(".copy-btn").addEventListener("click", function(){
    
   // input.select();
   // document.execCommand("copy");
//})

//let copyBtn = document.querySelector(".copy-text");

//copyBtn.addEventListener("click", function() {
//    let input = copyText.querySelector(".contract-address");
//    input.select();
//    document.execCommand("copy");
//}
//)
const checkIcon = document.querySelector('#check-icon');
const copyIcon = document.querySelector('#copy-icon');

function copyToClipboardTextContent() {
    copyToClipboard();
    copyBtn.textContent = "COPIED!"; 

    setTimeout(function() {
        copyBtn.textContent = "COPY";
    }, 5000);
}



//

function copyToClipboard() {
    input.select();
    input.setSelectionRange(0, 99999);

navigator.clipboard.writeText(input.value)
    .then(() => {
        console.log('Text copied to clipboard');
             
    })

    .catch(err => {
        console.error('Failed to copy text: ', err);
    });

}

function changeIcon() {
    copyIcon.style.display = 'none';
    checkIcon.style.display = 'inline-block';

    setTimeout(function(){
        copyIcon.style.display = 'inline-block';
        checkIcon.style.display = 'none';
    }, 5000);
}



function copyAndChangeIcon() {
    copyToClipboard();
    changeIcon();
}


