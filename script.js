/// functionality: search music by artist

// select elements

const searchInput = document.querySelector('#search')
const albumGrid = document.querySelector('.music-albums')

searchInput.value = '';

searchInput.addEventListener('input', function (event) {

    console.log(searchInput.value.length);

    // if the number of char search is upto 3 and above
    if (searchInput.value.length >= 3) {
        // console.log(searchInput.value);

        // checking for a specific artist name

        albumGrid.innerHTML = ''
        if(searchInput.value.toLowerCase() == 'wizkid'){

            for(let count = 0; count < 10; count++){

                albumGrid.innerHTML += ` <div class="album">
                            <div class="album-image"></div>
                            <p>@wizzy.com</p>
                            <span>Wizkid</span>
                        </div>`
            }

        }
        else if(searchInput.value.toLowerCase() == 'burnaboy'){
            albumGrid.innerHTML = ` <div class="album">
                        <div class="album-image"></div>
                        <p>@boo.com</p>
                        <span>Burnaboy</span>
                    </div>`
        }
        else if(searchInput.value.toLowerCase() == 'tems'){
            albumGrid.innerHTML = ` <div class="album">
                        <div class="album-image"></div>
                        <p>@t.com</p>
                        <span>Tems</span>
                    </div>`
        }
        else if(searchInput.value.toLowerCase() == 'kizzdaniel'){
            albumGrid.innerHTML = ` <div class="album">
                        <div class="album-image"></div>
                        <p>@boo.com</p>
                        <span>kizz daniel</span>
                    </div>`
        }
        else{
            albumGrid.innerHTML = 'please search for an artist in the database'

        }


    }


})