//Q NO 1
//A NO 1 

let firstName = prompt("Enter Your First Name ")
let lastName = prompt("Enter Your Last Name ")
let fullName = firstName + " " + lastName
console.log(fullName)


//Q No 2 
//A NO 2 


let mobile = prompt("Enter Your Favorite Mobile Model")
console.log(mobile.length)
document.writeln("<h2>Mobile Model Lenght</h2>")
document.writeln(mobile.length)



//Q NO 3 
//A NO 3

let n = "pakistani"
console.log(n.lastIndexOf("n"))
document.writeln(`<h2>String : ${n}</h2>`)
document.writeln(`<p>Index Number of 'n': ${n.indexOf("n")}</p>`)


//Q NO 4 
//A NO 4              

let l = "Hello World"
console.log(l.lastIndexOf("l"))
document.writeln(`<h2>String : ${l}</h2>`)
document.writeln(`<p>Index Number of 'l': ${l.lastIndexOf("l")}</p>`)


//Q NO 5
//A NO 5


let nam = "pakistani"
let value = nam.indexOf("i")
document.writeln(`<h2>String : ${nam}</h2>`)
document.writeln(`Character at index ${nam.indexOf("i")} : ${nam[value]} `)

//Q NO 6
//A NO 6


let firstName3 = "ismail"
let lastName3 = "iqbal"
let fullName3 = firstName3.concat(" ", lastName3)
console.log(fullName3)


//Q NO 7
//A NO 7 

let city = "hydrabad"
let indexNumber = city.indexOf("r")
let ending = city.slice(indexNumber + 1)
let newCity = "islam" + ending;
console.log(newCity)




//Q no 8 
//A no 8 

let message = "ali and sami are best friend . They play cricket and football together"
console.log(message)
let replace = message.replaceAll("and", "&")
console.log(replace)


//Q no 9 
//Q no 9 

let numberString = "472"
console.log("Value ----->", numberString)
console.log("Type ---->", typeof numberString)
let convertingNumber = +numberString
console.log("Value --->", convertingNumber)
console.log("Type --->", typeof convertingNumber)


//Q no 10 
//A no  10 

let userName2 = "peanuts"
let uppercase = userName2.toLocaleUpperCase()
console.log(uppercase)


//Q no 11
//A no 11


let languageName = "javascript"
let capitalFirstLetter = languageName[0].toLocaleUpperCase() + languageName.slice(1)
console.log(capitalFirstLetter)


//Q no 12 
//A no 12 

let number = 35.76
console.log(number)
let convert = number.toString().replaceAll(".", "")
console.log(convert)


//Q no 13 
//A no 13 

let flag = false
let userPassword = prompt("Enter a vaild Password ")
for (let i = 0; i < userPassword.length; i++) {
    if (userPassword.charAt(i) == "!" || userPassword.charAt(i) == "," || userPassword.charAt(i) == "@") {
        flag = true
        break
    }

} if (flag == true) {
    console.log("invalid")
} else {
    console.log("Thank You ")
}
console.log(userPassword)

































