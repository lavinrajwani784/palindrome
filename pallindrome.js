function pallindrome(mystring){
var input = mystring.replace(/[^A-Z0-9]/ig,"").toLowerCase()
var reversedinput = input.split("").reverse().join("")

if(input === reversedinput){
    document.write("<div>" + mystring + " is a pallindrome <div>")
}
else{
    document.write("<div>" + mystring + " is not a pallindrome <div>")
}
}

var mystring = prompt("enter the string to check fr pallindrome: ")
pallindrome(mystring)