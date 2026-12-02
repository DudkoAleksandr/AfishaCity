function render() {
  sortRoute();
  eventsBlock.innerHTML = null;
  for (let route of routes) {
    let date = new Date(route.date);
    let formatDay = new Intl.DateTimeFormat("ru", {
      day: "numeric",
    }).format(date);
    let formatMonth = new Intl.DateTimeFormat("ru", {
      month: "short",
    })
      .format(date)
      .toUpperCase();
    let levelIcon;
    let levelClass;

    if (route.level === "Легко") {
      levelIcon = "EasyIcon.png";
      levelClass = "easy-level ";
    } else if (route.level === "Средне") {
      levelIcon = "midleIcon.png";
      levelClass = "midle-level";
    } else if (route.level === "Сложно") {
      levelIcon = "hardIcon.png";
      levelClass = "hard-level";
    }

    const html = `
                    <div class="ivent__card">
              <div class="ivent__dates">
                <div class="ivent__date">
                  <p class="ivent__date-num">${formatDay}</p>
                  <p class="ivent__date-month">${formatMonth.slice(0, formatMonth.length - 1)}</p>
                </div>
                <div class="ivent__change">
                <div class="ivent__start">
                  <img
                    class="ivent__start-img"
                    src="./img/Badgeicon.png"
                    alt=""
                  />
                  <p class="ivent__start-text">Ближайший</p>
                </div>
                <div class="redact__card none">
  <img class="redact__logo" src="./img/EditingIcon.png" alt="" />
  <p class="redact__text">Редактируется</p>
</div>

              </div>
              </div>
              <p class="ivent__title">${route.name}</p>
              <p class="ivent__text">
                ${route.text}
              </p>
              <div class="ivent__level">
                <img
                  class="ivent__level-logo"
                  src="./img/RouteIcon.png"
                  alt=""
                />
                <p class="ivent__level-title">${route.distance} км</p>
                <div class="ivent__logos ${levelClass}">
                  <img
                    class="ivent__logos-logo"
                    src="./img/${levelIcon}"
                    alt=""
                  />
                  <p class="ivent__logos-text">${route.level}</p>
                </div>
              </div>
              <div class="ivent__adres">
                <img
                  class="ivent__adress-img"
                  src="./img/RouteCardIcon.png"
                  alt=""
                />
                <p class="ivent__adress">${route.start}</p>
              </div>
                            <div class="card__change">
                <div class="card__correct">
                  <img
                    class="card__correct-icon"
                    src="./img/GhostIcon.png"
                    alt=""
                  />
                  <button class="card__correct-text" id='${route.id}'>Редактировать</button>
                </div>
                <div data-id='${route.id}' class="card__del">
                  <img class="card__del-img" src="./img/IconGlyph.png" alt="" />
                </div>
              </div>
            </div>
        `;
    eventsBlock.insertAdjacentHTML("beforeend", html);
  }

  editRoute();
  deliteRoute();
  filterRoute.innerHTML = `По ближайшей дате · ${routes.length} маршрута`;
}
function deliteRoute() {
  const btnsDelRoute = document.querySelectorAll(".card__del");
  for (let btnDelRoute of btnsDelRoute) {
    btnDelRoute.addEventListener("click", () => {
      for (let i = 0; i < routes.length; i++) {
        if (routes[i].id == btnDelRoute.dataset.id) {
          if (modal.classList.contains("modal__hidden")) {
            modal.classList.remove("modal__hidden");
          }
          const btnModal = document.querySelector(".btn__modal");
          btnModal.addEventListener("click", () => {
            modal.classList.add("modal__hidden");
          });
          const btnModalDel = document.querySelector(".del__red");
          btnModalDel.addEventListener("click", () => {
            routes.splice(i, 1);
            modal.classList.add("modal__hidden");
            render();
            localStorage.setItem("routes", JSON.stringify(routes));
          });
          // confirm('ТОчно удалить?')
          // routes.splice(i, 1);
          // render();
        }
      }
    });
  }
}
function resetForm() {
  addRouteBlock.reset();
  addRouteTitle.innerHTML = "Добавить маршрут";
}
function editForm(route) {
  addRouteTitle.innerHTML = "Редактировать маршрут";
  routeName.value = route.name;
  routeDate.value = route.date;
  routeDistance.value = route.distance;
  startPoint.value = route.start;
  shortDescription.value = route.text;
  maxSymbol.innerHTML = route.text.length;
  selectedLevel = route.level;
  addRouteLogo.src = "./img/EditingIcon.png";
  addRouteSubTitle.innerHTML =
    "Измените данные и сохраните запись без создания дубликата.";
  btnAddRoute.innerHTML = "Сохранить";
  delRout.innerHTML = "Отменить";
  btnAddRoute.classList.add("safe");
  imgBtnAdd.src = "./img/Button!PrimaryIcon.png";
  imgBtnDel.src = "./img/Button!SecondaryIcon.png";
  addRouteBlock.classList.add("ivents__add-green");
  const levelCards = document.querySelectorAll(".level__card");
  for (let level of levelCards) {
    if (selectedLevel === "Сложно") {
      selectedLevels = "hard";
      if (level.classList.contains(selectedLevels)) {
        level.classList.add("activ");
      } else {
        level.classList.remove("activ");
      }
    } else if (selectedLevel === "Легко") {
      selectedLevels = "easy";
      if (level.classList.contains(selectedLevels)) {
        level.classList.add("activ");
      } else {
        level.classList.remove("activ");
      }
    } else if (selectedLevel === "Средне") {
      selectedLevels = "midle";
      if (level.classList.contains(selectedLevels)) {
        level.classList.add("activ");
      } else {
        level.classList.remove("activ");
      }
    }
  }
}

function editRoute() {
  const btnsChange = document.querySelectorAll(".card__correct-text");
  const eventCards = document.querySelectorAll(".ivent__card");
  const redactCards = document.querySelectorAll(".redact__card");
  for (let i = 0; i < btnsChange.length; i++) {
    let btnChange = btnsChange[i];

    btnChange.addEventListener("click", () => {
      for (let eventCard of eventCards) {
        eventCard.classList.remove("ivents__add-green");
      }

      for (let route of routes) {
        if (btnChange.id === route.id) {
          editRouteId = route.id;

          editForm(route);
          redactCards[i].classList.remove("none");
          eventCards[i].classList.add("ivents__add-green");
        }
      }
    });
  }
  resetForm();
}

function addRoute() {
  const newRoute = {
    id: crypto.randomUUID(),
    date: routeDate.value,
    name: routeName.value,
    distance: routeDistance.value,
    level: selectedLevel,
    start: startPoint.value,
    text: shortDescription.value,
  };

  let error = false;

  if (routeName.value.length < 3) {
    addRouteTitle.innerHTML = "Проверьте поля";
    addRouteLogo.src = "./img/CreateIcon.png";
    addRouteBlock.classList.add("ivents__add-red");
    btnAddRoute.innerHTML = "Исправить";
    imgBtnAdd.src = "./img/Button!Primary.png";
    nameRout.innerHTML = "Введите не меньше 3 символов.";
    nameRout.classList.add("error-text");
    routeName.classList.add("error-input");
    error = true;
  } else {
    nameRout.innerHTML = "Минимум 3 символа";
    nameRout.classList.remove("error-text");
    routeName.classList.remove("error-input");
  }
  if (Number(routeDistance.value) < 0) {
    addRouteTitle.innerHTML = "Проверьте поля";
    addRouteLogo.src = "./img/CreateIcon.png";
    addRouteBlock.classList.add("ivents__add-red");
    btnAddRoute.innerHTML = "Исправить";
    imgBtnAdd.src = "./img/Button!Primary.png";

    distanceRout.innerHTML = "Укажите дистанцию больше 0 км.";
    distanceRout.classList.add("error-text");
    routeDistance.classList.add("error-input");
    error = true;
  } else {
    distanceRout.innerHTML = "Только положительное число";
    distanceRout.classList.remove("error-text");
    routeDistance.classList.remove("error-input");
  }
  if (startPoint.value === "") {
    addRouteTitle.innerHTML = "Проверьте поля";
    addRouteLogo.src = "./img/CreateIcon.png";
    addRouteBlock.classList.add("ivents__add-red");
    btnAddRoute.innerHTML = "Исправить";
    imgBtnAdd.src = "./img/Button!Primary.png";

    pointRout.innerHTML = "Укажите место старта.";
    pointRout.classList.add("error-text");
    startPoint.classList.add("error-input");
    error = true;
  } else {
    pointRout.innerHTML = "Укажите понятный ориентир";
    pointRout.classList.remove("error-text");
    startPoint.classList.remove("error-input");
  }
  if (routeDate.value === "") {
    addRouteTitle.innerHTML = "Проверьте поля";
    addRouteLogo.src = "./img/CreateIcon.png";
    addRouteBlock.classList.add("ivents__add-red");
    btnAddRoute.innerHTML = "Исправить";
    imgBtnAdd.src = "./img/Button!Primary.png";

    dateRout.innerHTML = "Выберите дату старта.";
    dateRout.classList.add("error-text");
    routeDate.classList.add("error-input");
    error = true;
    console.log("date");
  } else {
    dateRout.innerHTML = "Формат: день · месяц · год";
    dateRout.classList.remove("error-text");
    routeDate.classList.remove("error-input");
  }

  if (error === false) {
    addRouteLogo.src = "./img/plus.png";
    addRouteBlock.classList.remove("ivents__add-red");
    btnAddRoute.innerHTML = "Добавить";

    routes.push(newRoute);
    localStorage.setItem("routes", JSON.stringify(routes));
  }
}

function sortRoute() {
  for (let route of routes) {
    let date = new Date(route.date).getTime();
    route.dateNumber = date;
  }
  routes.sort((a, b) => a.dateNumber - b.dateNumber);
}

function safeEditRoute(route) {
  if (route.id == editRouteId) {
    route.name = routeName.value;
    route.date = routeDate.value;
    route.distance = routeDistance.value;
    route.level = selectedLevel;
    route.start = startPoint.value;
    route.text = shortDescription.value;
    btnAddRoute.classList.remove("safe");
    resetForm();
    addRouteSubTitle.innerHTML =
      "Новая прогулка сохранится только в этом браузере.";
    btnAddRoute.innerHTML = "Добавить";
    imgBtnAdd.src = "./img/Button!Plus.png";
    addRouteLogo.src = "./img/plus.png";
    delRout.innerHTML = "Очистить";
    imgBtnDel.src = "./img/Button!del.png";
    addRouteBlock.classList.remove("ivents__add-green");

    localStorage.setItem("routes", JSON.stringify(routes));
  }
}

function cleanLevel() {
  selectedLevel = "Легко";
  const levelCard = document.querySelectorAll(".level__card");
  for (let level of levelCard) {
    if (level.classList.contains("activ")) {
      level.classList.remove("activ");
    }
    if (level.classList.contains("easy")) {
      level.classList.add("activ");
    }
  }
}
