


// The inputs are taken from the user
let a = Number(prompt("please Enter 'a' value.", 81));
let b = Number(prompt("please Enter 'b' value.", 19));
let m = Number(prompt("please Enter 'm' value.", 100));
let x0 = Number(prompt("please Enter 'x0' value.", 10));


let tmpX0 = x0;

// Finding prime factors using the factorization function
let factors = Tajzie(m);



// Counter for the theorem conditions
let conditionsOftheorem = 0;



// Three conditions are checked here
if (BMM(b, m) == 1) {
    conditionsOftheorem = 1;
    let secondCondition = factors.every((e) => {
        return a % e == 1;

    })
    if (secondCondition == true) {
        conditionsOftheorem = 2;
        if ((m % 4) == 0) {
            if (a % 4 == 1) {
                conditionsOftheorem = 3;
            }
        }
        else {
            conditionsOftheorem = 3;
        }
    }

}

let h1 = document.querySelector("body h1");


// Displaying whether the theorem is complete or not
if (conditionsOftheorem == 3) {
    console.log("three condition is true ==> generator is complete");
    h1.textContent = "The generator is full-period"
}
else {
    console.log("it's wrong");
    h1.textContent = "The generator is not full-period"
}


// Defining the necessary variables for placing data in the table
let ans;
let newX;

let counter = 0;
let appendDataPlace = document.querySelector("div.min-content table tbody.data-root");
let body = document.querySelector("body");
let DataArray = [""];
let breakFlag = 0;
let timeFlag = true;

for (let i = 0; i < m + 2; i++) {
    // Generator formula
    newX = ((a * x0 + b) % m);
  
    if (breakFlag == 1) {
        break
    }
    // Stop condition
    // if (DataArray.indexOf(newX) == true) {
    //     breakFlag = 1;

    // }
    if (DataArray.indexOf(newX) !== -1) {
        breakFlag = 1;
    }
    // Adding new data to the array that stores the generated numbers
    DataArray.push(newX);


    if (i == 0 && newX == 0) {

        DataArray = DataArray.filter(function (item) {
            return item !== 0;
        })

    }
    // Replacing the obtained value with the initial value
    x0 = newX;

    // Inserting and placing the obtained data into the main file table
    appendDataPlace.insertAdjacentHTML('beforeend', `
        <tr class="table-primary animation" id=${i}>
            <td class="counter"><span>${counter++}</span></td>
            <td class="data">${DataArray[i]}</td>
            <td class="normal-data">${DataArray[i] / m}</td>
        </tr>
        `);

}


// Manually inserting the initial data into the table
let rows = [...document.querySelectorAll("tbody tr")];
let tdData = [...document.querySelectorAll("tbody tr td.data")];
let tdNormalData = [...document.querySelectorAll("tbody tr td.normal-data")];

tdData[0].textContent = tmpX0;

tdNormalData[0].textContent = tmpX0 / m;
let moveScroll;




// Assigning row IDs in the table for scroll movement
setTimeout(function () {
    let k = 0;
    moveScroll = setInterval(function () {
        if (k != rows.length) {
            window.location.href = `#${k}`
            k++
        }

    }, 450)
}, 6000)



// Clicking, mouse movement, and keyboard pressing stop the automatic scrolling of the page
body.addEventListener("mousemove", function () {
    clearInterval(moveScroll)
})

body.addEventListener("click", function () {
    clearInterval(moveScroll)
})
body.addEventListener("keydown", function () {
    clearInterval(moveScroll)
})


for (let i = 0; i < rows.length; i++) {
    rows[i].style.animationDelay = `${i / 3}s`;
    body.addEventListener("scroll", function () {

    })

}






// Function to find the greatest common divisor
function BMM(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    if (b > a) { var temp = a; a = b; b = temp; }
    while (true) {
        if (b == 0) return a;
        a %= b;
        if (a == 0) return b;
        b %= a;
    }
}


// Function to find prime factors
function Tajzie(remainder) {
    var factors = [], i;

    for (i = 2; i <= remainder; i++) {
        while ((remainder % i) === 0) {
            factors.push(i);
            remainder /= i;
        }
    }

    return factors;
}

