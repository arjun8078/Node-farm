module.exports=(temp,products)=>{
    let output=temp.replace(/{%TITLE%}/g,products.productName)
    output=output.replace(/{%IMAGES%}/g,products.image)
     output=output.replace(/{%PRICES%}/g,products.price)
     output=output.replace(/{%DECRIPTION%}/g,products.description)
     output=output.replace(/{%LOCATION%}/g,products.from)
     output=output.replace(/{%NUTRIENTS%}/g,products.nutrients)
     output=output.replace(/{%COUNT%}/g,products.quantity)
      output=output.replace(/{%ID%}/g,products.id)
     if(!products.organic){
        output=output.replace(/{%NOT_ORGANIC%}/g,'not-organic')

       
     }
      return output
}