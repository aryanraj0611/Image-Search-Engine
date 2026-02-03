let searchForm= document.querySelector("#search-form");
let searchBox= document.querySelector("#search-box");
let searchResult= document.querySelector("#search-result");
let ShowMoreBtn= document.querySelector("#show-more-btn");

let accessKey= "DKDx-ay3-rdxYbovIBsrNOEQhst9g7Cth6dC32bnKaw";
let keyword= "";
let page=1;

async function searchImages() { 
    keyword= searchBox.value;
    const url= `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

    const response= await fetch(url);
    const data= await response.json();
    const results= data.results;

    if(page === 1){
        searchResult.innerHTML="";
    } 
    results.map((result)=> {
        const image= document.createElement("img");
        image.src= result.urls.small;
        const imageLink= document.createElement("a");
        imageLink.href= result.links.html;
        imageLink.target= "_blank";

        imageLink.appendChild(image);
        searchResult.appendChild(imageLink); 
    }) 

    ShowMoreBtn.style.display= "block";
}

searchForm.addEventListener("submit", function(event){
    event.preventDefault();
    page=1;
    searchImages();
});

ShowMoreBtn.addEventListener("click", function(){
    page++;
    searchImages();
})