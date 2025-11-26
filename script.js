
let user = {
    hobby: 'swiming',
    premium: true,
}

let {
    mood = 'happy',
    hobby,
    premium
} = user;

user.mood = 'happy';
user.hobby = 'skydiving';
user.premium = false;

let keys = Object.keys(user);

for (let key of keys) {
    console.log(`${key}: ${user[key]}`);
}

let human = {
    name: 'Danylo',
    age: 15
}

let {
    name,
    age
} = human;

let arr = [name,age];

function countProps(arr){
    return arr.length;
}

console.log(countProps(arr));

let employees = {
    danylo: 27,
    petro: 9,
    oleg: 24
}

let {
    danylo,
    petro,
    oleg
} = employees;

let arrEmployees = [danylo,petro,oleg]

function findBestEmployee(employees){
    let keys = Object.keys(employees);
    let max = Math.max(...arrEmployees);
    
    for (let key of keys) {
        if (employees[key] === max) {
            return `${key}: ${employees[key]}`
        }
    }
}

console.log(findBestEmployee(employees));

let employeesSalary = {
    danyloSalary: 40000,
    petroSalary: 25000,
    olegSalary: 15000
}

let {
    danyloSalary,
    petroSalary, 
    olegSalary
} = employeesSalary

let salaryArr = [danyloSalary,petroSalary,olegSalary];

function countTotalSalary(employees) {

    let total = 0;

    for (let item of salaryArr) {
        total += item;
    }

    return total;
}

console.log(countTotalSalary(employeesSalary));

let people = [
    {name: 'danylo', age: 15, city: 'Lviv'},
    {name: 'petro', age: 13, city: 'kyiv'},
    {name: 'oleg', age: 14, city: 'Stryi'},
]

let [
    {
        name: firstName,
        age: firstAge,
        city: firstCity
    },
    {
        name: secondName,
        age:  secondAge,
        city: secondCity
    },    
    {
        name: thirdName,
        age:  thirdAge,
        city: thirdCity
    },
] = people;

let peopleArr = [];

function getAllPropValues(arr, prop) {
    for (let item of arr) {
        if (prop === item.name) {
            peopleArr.push(item);
        }
    }

    return peopleArr;

}

console.log(getAllPropValues(people,secondName));

let products = [
    {name: 'apple', price: 20, quantity: 5},
    {name: 'bananas', price: 30, quantity: 3},
    {name: 'melon', price: 50, quantity: 2},
    {name: 'kivi', price: 30, quantity: 3},
]

let [
    {
        name: productApple,
        price: priceApple,
        quantity: quantityApple
    },
    {
        name: productbananas,
        price: pricebananas,
        quantity: quantitybananas
    },
    {
        name: productMelon,
        price: priceMelon,
        quantity: quantityMelon
    },
    {
        name: productKivi,
        price: priceKivi,
        quantity: quantityKivi
    }
] = products;

let total = 0;

function calculateTotalPrice(allProdcuts, productName){
    for (let item of allProdcuts) {
        if (item.name === productName) {
            total = item.price * item.quantity;
        }
    }

    return total;
}

console.log(calculateTotalPrice(products,'kivi'));

let input;
let message;

let account = {
    balance: 2450,
    subscribe: false,
    deposit: function() {
        while (true) {
            input = prompt('вкажіть суму яку ви хочете поповнити на рахунок');
            
            if (input === null) {
                alert('скасовано користувачем');
                break;
            }

            input = Number(input);

            if (input <= 0 ) {
                alert('сума має бути більша за 0');
            }

            if (isNaN(input)) {
                alert('вкажіть число');
            }

            if (input > 0) {
                balance += input;
                return alert(`ваш рахунок поповнено на ${input} гривень, ваш баланс ${balance} гривень`);
            }
        }  
    },
    withdraw: function() {
        while (true) {
            input = prompt('вкажіть суму яку хочете зняти з вашого рахунку?');

            if (input === null) {
                alert('скасовано користувачем');
                break;
            }

            input = Number(input);

            if (input <= 0 ) {
                alert('сума має бути більша за 0');
            }

            if (isNaN(input)) {
                alert('вкажіть число');
            }

            if (input > balance) {
                alert('сума перевищує ваш баланс')
            }

            if (input > 0 && input <= balance) {
                balance -= input;
                return alert(`з вашого рахунку було знято ${input} гривень, на вашому рахунку залишилось ${balance} гривень`);
            }
        } 
    },
    paySubscribe: function() {

        while (true) {
            input = prompt('яку підписку ви хочете придбати, pro, pro plus, pro max');

            if (input === 'pro') {
                alert('ви вибрали pro. До сплати 200 гривень. Оплатити?');
                alert('ви дійсно хочете оплатити?');

                if (balance >= 200) {
                    subscribe = 'pro';
                    balance -= 200;
                    return alert(`оплати пройшла, на рахунку залишилось ${balance} гривень`);
                }
                else if (balance < 200) {
                    return alert('на вашому рахунку не достатньо коштів');
                }
            }
            if (input === 'pro plus') {
                alert('ви вибрали pro plus. До сплати 300 гривень. Оплатити?');
                alert('ви дійсно хочете оплатити?');

                if (balance >= 300) {
                    subscribe = 'pro plus';
                    balance -= 300;
                    return alert(`оплати пройшла, на рахунку залишилось ${balance} гривень`);
                }
                else if (balance < 300) {
                    return alert('на вашому рахунку не достатньо коштів');
                }
            }
            if (input === 'pro max') {
                alert('ви вибрали pro max. До сплати 450 гривень. Оплатити?');
                alert('ви дійсно хочете оплатити?');

                if (balance >= 450) {
                    subscribe = 'pro max';
                    balance -= 450;
                    return alert(`оплати пройшла, на рахунку залишилось ${balance} гривень`);
                }
                else if (balance < 450) {
                    return alert('на вашому рахунку не достатньо коштів');
                }
            }
            if (input === null) {
                return alert('скасовано користувачем')
            }
            else {
                alert('попробуйте ще раз');
            }
        }
    },
    selectOption: function() {
        message = confirm('ви хочете поповнити рахунок?');
        if (message) {
            deposit();
        }
        message = confirm('ви хочете зняти гроші з рахунку?');
        if (message) {
            withdraw();
        }
        message = confirm('ви хочете придбати підписку?');
        if (message) {
           paySubscribe();
        }
    }
}

let {
    balance,
    subscribe,
    deposit,
    withdraw,
    paySubscribe,
    selectOption
} = account

selectOption();








