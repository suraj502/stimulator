async function name(params) {
     return new Promise(resolve => {
        setTimeout(() => {
            resolve(params);
        }, 2000);
     });
    }
    async function main(ans) {
         let res = await name(ans);
            // create a new <p> element
            let p = document.createElement("p");
            p.textContent = res;
            document.querySelector(".box").appendChild(p); 
}
async function sequence() {
    await main("initializing hacking...");
    await main("reading your files ...");
    await main("password file detected ...");
    await main("sending all password files..")
    await main("cleaning up...")
}
sequence();
