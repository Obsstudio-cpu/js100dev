/*
  Implement a function `calculateTotalSpentByCategory` which takes a list of transactions as parameter
  and return a list of objects where each object is unique category-wise and has total price spent as its value.
  transactions is an array where each
  Transaction - an object like 
        {
		id: 1,
		timestamp: 1656076800000,
		price: 10,
		category: 'Food',
		itemName: 'Pizza',
	}
  Output - [{ category: 'Food', totalSpent: 10 }] // Can have multiple categories, only one example is mentioned here
*/

//learining little bit about object 
//convert map(key value) to object and push to array 

function calculateTotalSpentByCategory(transactions) {
 

  let newTransactionArray = [];
  let transactionMap = new Map();

  for(let trans of transactions){

    if(!transactionMap.has(trans.category)){
      transactionMap.set(trans.category,trans.price);

    }else{
      transactionMap.set(
        trans.category,
        transactionMap.get(trans.category)+ trans.price
      )
    }

  }

  for(const [key,value] of transactionMap ){
    newTransactionArray.push({
      category: key,
      totalSpent: value
    })
  }





  return newTransactionArray;
}

module.exports = calculateTotalSpentByCategory;



//optimal solution 
// function calculateTotalSpentByCategory(transactions) {
//     const categoryMap = new Map();

//     for (const transaction of transactions) {
//         const { category, price } = transaction;

//         categoryMap.set(
//             category,
//             (categoryMap.get(category) || 0) + price
//         );
//     }

//     return Array.from(categoryMap, ([category, totalSpent]) => ({
//         category,
//         totalSpent
//     }));
// }

// module.exports = calculateTotalSpentByCategory;
