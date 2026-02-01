const genratebutton = document.querySelector("#genrateBtn");
const passwordtext = document.querySelector("#passwordText");
const lengthSlider = document.querySelector("#lengthSlider")
const lengthDisplay = document.querySelector("#lengthDisplay");
const uppercase = document.querySelector("#uppercase");
const lowercase = document.querySelector("#lowercase");
const numbers = document.querySelector("#number");
const symbols = document.querySelector("#symbols");
const copyBtn = document.querySelector("#copyBtn");
const copiedmessage = document.querySelector("#copiedmessage");


lengthSlider.addEventListener('input', function() {
    lengthDisplay.textContent = this.value;
})

const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numbersChars = '0123456789';
const symbolsChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';


function genratepassword() {
    let chars = '';
    let password = '';

    if(uppercase.checked)chars += uppercaseChars;
    if(lowercase.checked)chars += lowercaseChars;
    if(numbers.checked)chars += numbersChars;
    if(symbols.checked)chars += symbolsChars;
    if(chars === ''){
        alert('Please Enter At Least One Character Type!');
        return;
    }
    const length = parseInt(lengthSlider.value)

for(let i = 0; i < length; i++){
const randomindex = Math.floor(Math.random() * chars.length);
password += chars[randomindex];
}
passwordtext.textContent = password;
}

copyBtn.addEventListener('click', ()=>{
    const password = passwordtext.textContent;
    navigator.clipboard.writeText(password).then(()=>{
        copiedmessage.classList.add('show');

    setTimeout(()=>{
        copiedmessage.classList.remove('show');
    }, 1500)
    })
})

genratebutton.addEventListener('click', genratepassword);

genratepassword();