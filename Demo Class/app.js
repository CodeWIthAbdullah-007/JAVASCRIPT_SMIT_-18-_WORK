// objets Constructors
// var objet1 = {
//     name : "Basic",
//     price : 3.99,
//     space : 100,
//     tansfer : 1000,
//     pages : 10
// }

function plan (name, price, space, tansfer, pages) {
    this.name = name;
    this.price = price;
    this.space = space;
    this.tansfer = tansfer;
    this.pages = pages;
}

var plan1 = new plan("Basic", 3.99, 100, 1000, 10)

console.log(plan1);


console.log('this', this);
