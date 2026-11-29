function bankAccount(){
    let balance = 1000;
    
    return {
        deposit(amount){
            if(amount <= 0){
                console.log("Inavalid amount!");
                return;
            }
            balance += amount;
            console.log("Amount deposited successfuly");
        },

        withdraw(amount){
            if(amount <= 0 && balance - amount < 0){
                console.log("Insufficient balance or Inavalid amount!");
                return;
            }
            balance -= amount;
            console.log("Amount withdrawn successfuly");
        },

        getBalance(){
            console.log(`Balance = ${balance}`);
        }
    }
}

let b1 = bankAccount();
b1.getBalance();
b1.deposit(5000);
b1.getBalance();
b1.withdraw(5500);
b1.getBalance();

b1.balance = 100000;
b1.getBalance();