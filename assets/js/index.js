// WRITE YOUR JS CODE HERE
"use strict"
const navbar=document.querySelector("nav"); 
const todayInSpaceSection =document.querySelector("#today-in-space");
const launchesSection =document.querySelector("#launches");
const featuredLaunch=document.querySelector("#featured-launch");
const planetsSection =document.querySelector("#planets");
const apodDate =document.querySelector("#apod-date");
const apodDateInput=document.querySelector("#apod-date-input");
const loadDateBtn=document.querySelector("#load-date-btn");
const dateofSearchSpan=document.querySelector(".date-input-wrapper span");
const apodImage=document.querySelector("#apod-image");
const apodTitle=document.querySelector("#apod-title");
const apodDateDetails=document.querySelector("#apod-date-detail");
const apodExplanation=document.querySelector("#apod-explanation");
const apodCopyright=document.querySelector("#apod-copyright");
const apodDateInfo=document.querySelector("#apod-date-info");
const apodMediaType=document.querySelector("#apod-media-type");
const todayApodBtn=document.querySelector("#today-apod-btn");
const navBtns=document.querySelectorAll(".nav-link");
const launchesGrid=document.querySelector("#launches-grid");
const planetsGrid=document.querySelector("#planets-grid");
const planetCardInfo=document.querySelector("#planet-detailes-card");
const PlanetsComparison=document.querySelector("#planet-comparison-tbody");




getTodayInSpace()


navbar.addEventListener("click",function(e){
    const todayBtn = e.target.closest("#todayInSpace");
    const launchesBtn = e.target.closest("#launchesbtn");
    const planetsBtn = e.target.closest("#plantsbtn");
    if(todayBtn){
        console.log("this is today in space");
        todayInSpaceSection.classList.remove("hidden")
        planetsSection.classList.add("hidden")
        launchesSection.classList.add("hidden")
        getTodayInSpace();   
        resetActiveButtons()
          navBtns[0].classList.add("bg-blue-500/10","text-blue-400")
           navBtns[0].target.classList.remove("text-slate-300")
    }
    else  if(launchesBtn){
        console.log("launches");
        todayInSpaceSection.classList.add("hidden")
        planetsSection.classList.add("hidden")
        launchesSection.classList.remove("hidden")
        resetActiveButtons()
           navBtns[1].classList.add("bg-blue-500/10","text-blue-400")
           navBtns[1].classList.remove("text-slate-300")
        getLaunches();
    }
     else  if(planetsBtn){
        console.log("plants");
        console.log(e.target);
        todayInSpaceSection.classList.add("hidden")
        planetsSection.classList.remove("hidden")
        launchesSection.classList.add("hidden")
        resetActiveButtons()
           navBtns[2].classList.add("bg-blue-500/10","text-blue-400")
           navBtns[2].classList.remove("text-slate-300")
           getPlanets();
    }

})

function resetActiveButtons() {
   navBtns.forEach((btn) => {
        btn.classList.remove("bg-blue-500/10", "text-blue-400");
        btn.classList.add("text-slate-300");
    });
    
}


todayApodBtn.addEventListener("click",function(){
    getTodayInSpace();
})

    async function getTodayInSpace(){
      let todayInSpace=  await fetch("https://api.nasa.gov/planetary/apod?api_key=GOXuRozRhltnXTmO7hkd5vIxTKFIKnBFUKATd4Ja")
      let todayInSpaceData=await todayInSpace.json();
        console.log(todayInSpaceData)
                const formattedDate = new Date(todayInSpaceData.date).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",});

        apodDate.textContent=`Astronomy Picture of the Day - ${formattedDate}`
        dateofSearchSpan.textContent=formattedDate
        apodImage.setAttribute("src","");
        apodImage.setAttribute("src",todayInSpaceData.hdurl);
        apodTitle.textContent=todayInSpaceData.title
        apodDateDetails.textContent=formattedDate
        apodExplanation.textContent=todayInSpaceData.explanation
        apodCopyright.textContent=todayInSpaceData.copyright
        apodDateInfo.textContent=formattedDate
        apodMediaType.textContent=todayInSpaceData.media_type

        

       
      
        
    }



    apodDateInput.addEventListener("input",function(){
        dateofSearchSpan.textContent=new Date(apodDateInput.value).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",});


    })


     loadDateBtn.addEventListener("click", async function(){
      let  dateFormate= new Date(apodDateInput.value).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",});

       
            let spaceToday = await fetch(`https://api.nasa.gov/planetary/apod?api_key=GOXuRozRhltnXTmO7hkd5vIxTKFIKnBFUKATd4Ja&date=${apodDateInput.value}`)
            let spaceTodayData=await spaceToday.json();   
        apodDate.textContent=`Astronomy Picture of the Day - ${dateFormate}`
        dateofSearchSpan.textContent=dateFormate
        apodImage.setAttribute("src","");
        apodImage.setAttribute("src",spaceTodayData.hdurl);
        apodTitle.textContent=spaceTodayData.title
        apodDateDetails.textContent=dateFormate
        apodExplanation.textContent=spaceTodayData.explanation
        apodCopyright.textContent=spaceTodayData.copyright
        apodDateInfo.textContent=dateFormate
        apodMediaType.textContent=spaceTodayData.media_type
        
        console.log(apodDateInput.value);
        console.log(dateofSearchSpan);
                         

      
         
    })

async function getLaunches() {

  const upcominglaunches = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10");
  const upcominglaunchesData=await upcominglaunches.json()
  
  const fristRocket=upcominglaunchesData.results[0]
  
        
const date = new Date(fristRocket.window_start);
const formattedDate =date.toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const formattedTime = date.toLocaleTimeString("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});



featuredLaunch.innerHTML=`<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${fristRocket.status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">
                      ${fristRocket.name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${fristRocket.launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${fristRocket.rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${fristRocket.pad.location.celestial_body.length_of_day.split(" ")[0]}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${formattedDate}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${formattedTime} UTC</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${fristRocket.pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${fristRocket.pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                     ${fristRocket.mission.description}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                    <img  src="${fristRocket.image?.image_url || 'assets/images/launch-placeholder.png'}"
  onerror="this.onerror=null; this.src='assets/images/launch-placeholder.png';" alt="" class="absolute inset-0 w-full h-full object-cover"/>
                      
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>`
         

let cartona=""
            for(let i=1; i<upcominglaunchesData.results.length ; i++){
                const date = new Date(upcominglaunchesData.results[i].window_start);
const formattedDate =date.toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const formattedTime = date.toLocaleTimeString("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});

             cartona +=`<div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
                <i class="fas fa-space-shuttle text-5xl text-slate-700"></i>
                <img  src="${upcominglaunchesData.results[i].image?.image_url || 'assets/images/launch-placeholder.png'}"
  onerror="this.onerror=null; this.src='assets/images/launch-placeholder.png';" alt="" class="absolute inset-0 w-full h-full object-cover"/>
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    ${upcominglaunchesData.results[i].status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                    ${upcominglaunchesData.results[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${upcominglaunchesData.results[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedDate}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formattedTime} UTC</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${upcominglaunchesData.results[i].rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${upcominglaunchesData.results[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`
            }
            launchesGrid.innerHTML= cartona


            





 
    
}



async function getPlanets(){
    const AU = 149597870.7;
    const planets = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
  const planetsData=await planets.json()
  let cartona="";
  for(let i=0 ; i<planetsData.bodies.length ;i++){
    cartona +=`<div
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="${planetsData.bodies[i].id}"
              style="--planet-color: #eab308"
              onmouseover="this.style.borderColor='#eab30880'"
              onmouseout="this.style.borderColor='#334155'"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="${planetsData.bodies[i].image}"
                  alt="Mercury"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${planetsData.bodies[i].name}</h4>
              <p class="text-xs text-slate-400 text-center">${(planetsData.bodies[i].semimajorAxis/AU).toFixed(2)} AU</p>
            </div>`

  }
  planetsGrid.innerHTML=cartona
  const planetCard=document.querySelectorAll(".planet-card");

  console.log(planetsData.bodies)
    for(let j=0 ; j<planetCard.length ; j++){
planetCard[j].addEventListener("click",function(e){
 const planetId = this.getAttribute("data-planet-id");
  for(let i=0 ; i<planetsData.bodies.length ; i++){
    if(planetId ==planetsData.bodies[i].id)
    {
        planetCardInfo.innerHTML=`<div class="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-6">
            <div
              class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8"
            >
              <div
                class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0"
              >
                <div
                  class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6"
                >
                  <img
                    id="planet-detail-image"
                    class="w-full h-full object-contain"
                    src="${planetsData.bodies[i].image}"
                    alt="earth planet detailed realistic render with clouds and continents"
                  />
                </div>
                <div class="flex-1">
                  <div class="flex items-center justify-between mb-3 md:mb-4">
                    <h3
                      id="planet-detail-name"
                      class="text-2xl md:text-3xl font-space font-bold"
                    >
                      ${planetsData.bodies[i].name}
                    </h3>
                    <button
                      class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                    >
                      <i class="far fa-heart"></i>
                    </button>
                  </div>
                  <p
                    id="planet-detail-description"
                    class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base"
                  >
                  ${planetsData.bodies[i].description}
                  </p>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
                <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-ruler text-xs"></i>
                    <span class="text-xs">Semimajor Axis</span>
                  </p>
                  <p
                    id="planet-distance"
                    class="text-sm md:text-lg font-semibold"
                  >
                    ${(planetsData.bodies[i].semimajorAxis/1000000).toFixed(1)}M km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-circle"></i>
                    Mean Radius
                  </p>
                  <p id="planet-radius" class="text-lg font-semibold">
                    ${planetsData.bodies[i].meanRadius} km
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-weight"></i>
                    Mass
                  </p>
                  <p id="planet-mass" class="text-lg font-semibold">
                    ${planetsData.bodies[i].mass.massValue.toFixed(2)} × 10^${planetsData.bodies[i].mass.massExponent} kg
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-compress"></i>
                    Density
                  </p>
                  <p id="planet-density" class="text-lg font-semibold">
                    ${planetsData.bodies[i].density} g/cm³
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-sync-alt"></i>
                    Orbital Period
                  </p>
                  <p id="planet-orbital-period" class="text-lg font-semibold">
                    ${planetsData.bodies[i].sideralOrbit}  days
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-redo"></i>
                    Rotation Period
                  </p>
                  <p id="planet-rotation" class="text-lg font-semibold">
                    ${planetsData.bodies[i].sideralRotation} hours
                  </p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-moon"></i>
                    Moons
                  </p>
                  <p id="planet-moons" class="text-lg font-semibold">${planetsData.bodies[i].moons?.length??0}</p>
                </div>
                <div class="bg-slate-900/50 rounded-lg p-4">
                  <p
                    class="text-xs text-slate-400 mb-1 flex items-center gap-1"
                  >
                    <i class="fas fa-arrows-alt-v"></i>
                    Gravity
                  </p>
                  <p id="planet-gravity" class="text-lg font-semibold">
                    ${(planetsData.bodies[i].gravity).toFixed(2)} m/s²
                  </p>
                </div>
              </div>
            </div>
            <div class="space-y-6">
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                  Discovery Info
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovered By</span>
                    <span
                      id="planet-discoverer"
                      class="font-semibold text-right"
                      >${planetsData.bodies[i].discoveredBy==""?"Known since antiquity":planetsData.bodies[i].discoveredBy}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Discovery Date</span>
                    <span id="planet-discovery-date" class="font-semibold"
                      >${planetsData.bodies[i].discoveryDate==""?"Ancient times":planetsData.bodies[i].discoveryDate} </span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Body Type</span>
                    <span id="planet-body-type" class="font-semibold"
                      >${planetsData.bodies[i].isPlanet==true?"Planet":"Not Planet"}</span
                    >
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Volume</span>
                    <span id="planet-volume" class="font-semibold"> ${
    planetsData.bodies[i].vol
      ? `${planetsData.bodies[i].vol.volValue.toFixed(2)} × 10<sup>${planetsData.bodies[i].vol.volExponent}</sup> km<sup>3</sup>`
      : "N/A"
  }</span>
                  </div>
                </div>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                  Quick Facts
                </h4>
                <ul id="planet-facts" class="space-y-3 text-sm">
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Only known planet with liquid water</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Atmosphere contains 78% nitrogen</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Magnetic field protects from solar wind</span
                    >
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                    <span class="text-slate-300"
                      >Formed 4.54 billion years ago</span
                    >
                  </li>
                </ul>
              </div>
              <div
                class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6"
              >
                <h4 class="font-semibold mb-4 flex items-center">
                  <i class="fas fa-satellite text-blue-400 mr-2"></i>
                  Orbital Characteristics
                </h4>
                <div class="space-y-3 text-sm">
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Perihelion</span>
                    <span id="planet-perihelion" class="font-semibold"
                      >${((planetsData.bodies[i].perihelion)/1000000).toFixed(1)}M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Aphelion</span>
                    <span id="planet-aphelion" class="font-semibold"
                      >${((planetsData.bodies[i].aphelion)/1000000).toFixed(1)}M km</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Eccentricity</span>
                    <span id="planet-eccentricity" class="font-semibold"
                      >${planetsData.bodies[i].eccentricity}</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Inclination</span>
                    <span id="planet-inclination" class="font-semibold"
                      >${planetsData.bodies[i].inclination}°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Axial Tilt</span>
                    <span id="planet-axial-tilt" class="font-semibold"
                      >${planetsData.bodies[i].axialTilt}°</span
                    >
                  </div>
                  <div
                    class="flex justify-between items-center py-2 border-b border-slate-700"
                  >
                    <span class="text-slate-400">Avg Temperature</span>
                    <span id="planet-temp" class="font-semibold">${planetsData.bodies[i].avgTemp}°C</span>
                  </div>
                  <div class="flex justify-between items-center py-2">
                    <span class="text-slate-400">Escape Velocity</span>
                    <span id="planet-escape" class="font-semibold"
                      >${(planetsData.bodies[i].escape/1000).toFixed(2)} km/s</span
                    >
                  </div>
                </div>
              </div>
              <button
                class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold"
              >
                <i class="fas fa-book mr-2"></i>Learn More
              </button>
            </div>
          </div>`
    
    }
    }

}) 
   
}


let planetscartona="";
for(let k=0 ; k<planetsData.bodies.length ; k++){
planetscartona +=`<tr class="hover:bg-slate-800/30 transition-colors">
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
                      >
                        <div class="flex items-center space-x-2 md:space-x-3">
                          <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                            style="background-color: #eab308"
                          ></div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${planetsData.bodies[k].name}</span
                          >
                        </div>
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${(planetsData.bodies[k].semimajorAxis/AU).toFixed(2)} AU
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${((planetsData.bodies[k].meanRadius * 2)/1000).toFixed(2)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${(planetsData.bodies[k].mass.massValue *
  10 ** planetsData.bodies[k].mass.massExponent / 5.972e24).toFixed(3)}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${planetsData.bodies[k].sideralOrbit} days
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${planetsData.bodies[k].moons?.length??0}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span
                          class="px-2 py-1 rounded text-xs bg-orange-500/50 text-orange-200"
                          >${planetsData.bodies[k].type}</span
                        >
                      </td>
                    </tr>`
                    

}

PlanetsComparison.innerHTML=planetscartona
}

    