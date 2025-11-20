function carregar() {
    const msg = document.getElementById('mensagem')
    const img = document.getElementById('imagem')
    const data = new Date()
    const hora = data.getHours() 
    const minutos= data.getMinutes() 
    
  
  
   
    if(hora >= 0 && hora < 12){
        img.src = 'manha.jpg'
        document.body.style.background ='#d3bb99'
        msg.innerHTML =`Agora são exatamente ${hora}:${minutos} BOM DIA!.`
    }else if ( hora <= 18){
        img.src = 'tarde.jpg'
        document.body.style.background ='#50300cff'
        msg.innerHTML =`Agora são ${hora}:${minutos}   "BOA TARDE!".`
    }else{
        img.src = 'noite.jpg'
        document.body.style.background ='#2d3039'
        msg.innerHTML =`Agora são ${hora}:${minutos}   "BOA NOITE!".`
    }
}


