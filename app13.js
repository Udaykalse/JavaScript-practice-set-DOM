function test() {
    if (true) {
        var a = 1;
        let b = 2;
        const c = 3;
    }
    console.log(a);  // 1    
    console.log(b);  //  Error  
    console.log(c);  //   Error
}

test();