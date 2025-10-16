
  
  let info_pages=null
  function renderLoader() {
    const contenedor = document. getElementById ( 'personajes')
    const loader = document .createElement ('div')
    loader. setAttribute ('id','loader' )
    loader.appendChild (document.createTextNode ('cargando...'))
    contenedor.appendChild(loader)
  }  

  function hiddenLoader() {
    const contenedor = document.getElementById('personajes')
    const loader = document.getElementById ('loader')
    contenedor.removeChild(loader)
  }

    async function obtener_personajes(){
        const url = "https://rickandmortyapi.com/api/character";
        renderLoader()
        const response = await fetch (url)
            .then(res => res.json())
            .catch(err => console.log(err));
            const personajes= response.results; //guarda
            info_pages = response?.info 
            console.log('variable response', info_pages); 
            const contenedor=document.getElementById('personajes') //donde
            personajes.forEach((Element)=> {
                const contenedor_personajes = document.createElement('div');
                const img= document.createElement('img');
                img.src= Element.image //asign
                contenedor_personajes.appendChild(img )
                contenedor.appendChild(contenedor_personajes)

                
            });
            hiddenLoader()

        
    }
    function loadMore(){
        console.log ('load More');
    }
    const btn = document.getElementById('btn-load-more');
    btn.addEventListener('click ', loadMore);
    obtener_personajes();

//async sirve para que espera la funcion
//await sirve para saber en que punto deja de esperar (deben de ir juntos)

const darkModeButton = document.getElementById ('btn-load-mode');
function toggleDarkMode () {
     document.body.classList.toggle('dark-mode')
     if (document.body.classList.contains('dark-mode')){
        darkModeButton.textContent ='claro'
     } else {
        darkModeButton.textContent ='oscuro';
        
     }
}


darkModeButton.addEventListener('click', toggleDarkMode)