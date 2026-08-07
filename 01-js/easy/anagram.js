/*
  Write a function `isAnagram` which takes 2 parameters and returns true/false if those are anagrams or not.
  What's Anagram?
  - A word, phrase, or name formed by rearranging the letters of another, such as spar, formed from rasp.
*/


//Learning befor doing anything make you data in simpler formate for compresion do allthe chareter in lower case 
//creat hash map through Map function ;
//set id in hash map through set function 
//and get the value from get function 

//learn through coding 
//don't decleare let varibale twice i do i get error 
//making a function through arow function 

// function isAnagram(str1, str2) {
//   str1 = str1.toLowerCase();  //
//   str2 = str2.toLowerCase();
//   let lengthOfString1 = str1.length;
//   let lengthOfString2 = str2.length;
//   let string1Map = new Map();
//   let string2Map = new Map();
//   if(lengthOfString1 !== lengthOfString2){
//     return false;
//   }
//     for(let ch of str1){
//       string1Map.set(ch, (string1Map.get(ch) || 0)+1);
//     }

//     for(let ch of str2){
//       string2Map.set(ch,(string2Map.get(ch) || 0) + 1);
//     }

//     for(i=0; i< lengthOfString1;i++){
//       if(string1Map.get(str1[i]) !== string2Map.get(str1[i]))
//       return false;
//     }
//     return true;


    
 


// }

let isAnagram = (str1,str2)=>{

str1 = str1.toLowerCase();
str2 = str2.toLowerCase();

  if(str1.length != str2.length){
    return false;
  }

  let map = new Map();

  for(let ch of str1){
    map.set(ch,(map.get(ch) || 0)+1);
  }

  for(let ch of str2){
    if(!map.has(ch) || map.get(ch) === 0){
      return false;
    }
    map.set(ch,map.get(ch)-1);
  }
  return true;
}




// function isAnagram(str1,str2){

// str1 = str1.toLowerCase();
// str2 = str2.toLowerCase();

//   if(str1.length != str2.length){
//     return false;
//   }

//   let map = new Map();

//   for(let ch of str1){
//     map.set(ch,(map.get(ch) || 0)+1);
//   }

//   for(let ch of str2){
//     if(!map.has(ch) || map.get(ch) === 0){
//       return false;
//     }
//     map.set(ch,map.get(ch)-1);
//   }
//   return true;
// }




module.exports = isAnagram;
