
/*
  Implement a function `isPalindrome` which takes a string as argument and returns true/false as its result.
  Note: the input string is case-insensitive which means 'Nan' is a palindrom as 'N' and 'n' are considered case-insensitive.
*/

function isPalindrome(str) {

    str = str.toLowerCase();
    

    let newStr = '';
    for(let i =0; i <str.length; i++){
        if(str[i] === ' ' || str[i] === '!' || str[i] === '?' || str[i] === ',' || str[i] === '.'){
            continue;
        }
        newStr += str[i];
    }

    //revers the string
    let size = newStr.length-1;
    let check = '';
    for(let j =0; j <= size; j++){
        
        check += newStr[size-j];
        
    }
    console.log(check);
    console.log(newStr)
    // if( check == newStr){
    //     console.log("true")
    // }
    // console.log(false)
     

    //  if(check[1] === newStr[1]){
    //     console.log("true")
           
    //     }else{
    //         console.log(check[1]);
    //         console.log(newStr[1]);
    //     }
    for(let k =0; k <= size; k++){
        if(!(check[k] === newStr[k])){
        console.log("false");
           return false;
        }
        
    }
    console.log("pal")
    return true;
    

}

module.exports = isPalindrome;
