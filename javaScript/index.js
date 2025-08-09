function outerFun() {
    function innerFun() {
    console.log(x);
    console.log(y);
    let x = 20;
    let y = 30;

    }
    innerFun();
}

outerFun(); 