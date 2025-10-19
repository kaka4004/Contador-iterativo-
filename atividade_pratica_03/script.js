document.addEventListener('DOMContentLoaded', () => {
    let koko = 0;
    const erromensagembnt = document.getElementById('erro-mensagem')
    const valorContadorElement = document.getElementById('valor-contador');
    const incrementarbtn = document.getElementById('incrementar-btn');
    const decrementarbtn = document.getElementById('decrementar-btn');
    const resetarbtn = document.getElementById('resetar-btn');
    console.log("valorContadorElement :", valorContadorElement)      

    function atualizarContador() {
        console.log("Vc esta aqui!!")      
    }

    incrementarbtn.addEventListener('click', () => {
        console.log("Aqui vc Incrementa!!") 
        koko ++;
        valorContadorElement.textContent = koko;    
        if(koko > 0)
            koko;
        valorContadorElement.textContent = koko;
        erromensagembnt.textContent= ''; 
    });
    decrementarbtn.addEventListener('click', () =>{
        console.log("aqui vc Decrementa!!")
        valorContadorElement.textContent = koko;
        erromensagembnt.textContent = 'erro, valor inválido Incremente:';
        if(koko > 0){
           koko --; 
           valorContadorElement.textContent = koko;
           erromensagembnt.textContent = '';

        }
    
    });
     resetarbtn.addEventListener('click', () =>{
        console.log("aqui vc Reseta!!")
        koko = 0;
        valorContadorElement.textContent = koko;
        if(koko > 0)
            koko = 0;
        valorContadorElement.textContent = koko;
        erromensagembnt.textContent = '';
    });

    

    // Inicializa o contador na página
    atualizarContador();
});