function createCounter(){
    let count = 0;
    return {
        incrementCounter(){
            count ++;
            return count;
        },
        getCount(){
            return count;
        }
    }
}

const c1 = createCounter();
console.log(c1.getCount());

const c2 = createCounter();
console.log(c2.getCount());

c1.incrementCounter();
c1.incrementCounter();
c1.incrementCounter();
console.log(c1.getCount());

c2.incrementCounter();
c2.incrementCounter();
console.log(c2.getCount());
 
