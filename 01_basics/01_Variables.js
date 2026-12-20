const account_id = 123456789;
let accountEmail = "shivangranjan098@gmail.com";
var accountPassword = "12345";
accountCity = "Haldia"
let accountState

//  account_id = 2; //not allowed because account_id is a constant variable

accountEmail = "haldia@email.com";
accountPassword = "212121"
accountCity = "Patna"

console.log(account_id);

/*
Prefer not to use var beacause of issue in block and function scope.
Use let and const instead.
*/

console.table([account_id, accountEmail, accountPassword, accountCity, accountState]);
