/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */
// app.js
/**
 * ========================================
 * DOM ELEMENTS
 * ========================================
 */
// Meals Page Elements
const gridContainer = document.getElementById("recipes-grid");
const searchInput = document.getElementById("search-input");
const catGrid = document.getElementById("categories-grid");
const areaGrid = document.getElementById("areas-grid");
const btnViewAll = document.querySelector(".btnViewAll");
const listViewBtn = document.getElementById("list-view-btn");
const gridViewBtn = document.getElementById("grid-view-btn");
const recipesCount = document.getElementById("recipes-count");
const mealDetailsContainer = document.getElementById("meal-details");

// Products Page Elements
const productCategories = document.getElementById("product-categories");
const productsGrid = document.getElementById("products-grid");
const searchBtn = document.getElementById("search-product-btn");
const searchInputProducts = document.getElementById("product-search-input");
const lookUpBtn = document.getElementById("lookup-barcode-btn");
const barcodeInput = document.getElementById("barcode-input");
const productDetailModal = document.getElementById("product-detail-modal");

// Sidebar Elements
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("header-menu-btn");
const closeBtn = document.getElementById("sidebar-close-btn");
const overlay = document.getElementById("sidebar-overlay");
const mainContent = document.getElementById("main-content");

const loadingOverlay = document.getElementById("app-loading-overlay");

/**
 * ========================================
 * UTILITY FUNCTIONS
 * ========================================
 */
function showLoading(container) {
  container.innerHTML = `
    <div class="flex items-center justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>
  `;
}

function showError(
  container,
  message = "Something went wrong. Please try again.",
) {
  container.innerHTML = `
    <div class="flex flex-col items-center justify-center py-12 text-center">
      <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-exclamation-triangle text-red-500 text-2xl"></i>
      </div>
      <p class="text-gray-700 text-lg font-semibold">Oops!</p>
      <p class="text-gray-500 text-sm mt-2">${message}</p>
    </div>
  `;
}

function showEmpty(
  container,
  icon = "fa-search",
  title = "No results found",
  message = "Try searching for something else",
) {
  container.innerHTML = `
    <div class="flex flex-col items-center justify-center py-12 text-center">
      <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid ${icon} text-gray-400 text-2xl"></i>
      </div>
      <p class="text-gray-500 text-lg">${title}</p>
      <p class="text-gray-400 text-sm mt-2">${message}</p>
    </div>
  `;
}

const appLoadingOverlay = document.getElementById("app-loading-overlay");

function showAppLoading() {
  appLoadingOverlay.classList.remove("hidden");
  appLoadingOverlay.offsetHeight;

  appLoadingOverlay.classList.remove("opacity-0");
}

function hideAppLoading() {
  appLoadingOverlay.classList.add("opacity-0");

  setTimeout(() => {
    appLoadingOverlay.classList.add("hidden");
  }, 500);
}
/**
 * ========================================
 * PAGE MANAGEMENT
 * ========================================
 */
const pages = {
  mealsRecipesContainer: document.getElementById("mealsRecipesContainer"),
  "meal-details": document.getElementById("meal-details"),
  "products-section": document.getElementById("products-section"),
  "foodlog-section": document.getElementById("foodlog-section"),
};

function showPage(pageToShow) {
  for (let page in pages) {
    document.getElementById(page).classList.add("hidden");
  }
  document.getElementById(pageToShow).classList.remove("hidden");
}

function setActiveButton(activeId) {
  const buttons = ["homePage", "productPage", "foodlogPage"];
  buttons.forEach((id) => {
    const btn = document.getElementById(id).querySelector("a");
    if (id === activeId) {
      btn.classList.add("bg-emerald-50", "text-emerald-700");
      btn.classList.remove("text-gray-600", "hover:bg-gray-50");
    } else {
      btn.classList.remove("bg-emerald-50", "text-emerald-700");
      btn.classList.add("text-gray-600", "hover:bg-gray-50");
    }
  });
}

function updateHeader(title, description) {
  const headerTitle = document.getElementById("header-title");
  const headerDescription = document.getElementById("header-description");
  headerTitle.textContent = title;
  headerDescription.textContent = description;
}

function changePage(pageToShow) {
  showPage(pageToShow);
  switch (pageToShow) {
    case "mealsRecipesContainer":
      updateHeader(
        "Meals & Recipes",
        "Discover delicious and nutritious recipes tailored for you",
      );
      setActiveButton("homePage");
      break;
    case "products-section":
      setActiveButton("productPage");
      updateHeader(
        "Product Search",
        "Search packaged foods by name or barcode",
      );
      break;
  }
}

// Buttons
document.getElementById("homePage").addEventListener("click", () => {
  showPage("mealsRecipesContainer");
  setActiveButton("homePage");
  updateHeader(
    "Meals & Recipes",
    "Discover delicious and nutritious recipes tailored for you",
  );
  history.pushState({ page: "home" }, "", "home");
});
document.getElementById("foodlogPage").addEventListener("click", () => {
  showPage("foodlog-section");
  setActiveButton("foodlogPage");
  updateHeader("Food Log", "Track your daily nutrition and food intake");
  history.pushState({ page: "foodlog" }, "", "foodlog");
});
document.getElementById("productPage").addEventListener("click", () => {
  showPage("products-section");
  setActiveButton("productPage");
  updateHeader("Product Search", "Search packaged foods by name or barcode");
  initProductsPage();
  history.pushState({ page: "products" }, "", "products");
});

/**
 * ========================================
 * SIDEBAR
 * ========================================
 */
// Function to update sidebar based on screen size
function updateSidebarForScreenSize() {
  const isDesktop = window.innerWidth >= 1024;

  if (isDesktop) {
    sidebar.style.transform = "translateX(0)";
    sidebar.style.transition = "transform 0.3s ease";
    if (overlay) {
      overlay.style.display = "none";
      overlay.style.opacity = "0";
    }
  } else {
    sidebar.style.transform = "translateX(-100%)";
    sidebar.style.transition = "transform 0.3s ease";
    if (overlay) {
      overlay.style.display = "none";
      overlay.style.opacity = "0";
      overlay.style.transition = "opacity 0.3s ease";
    }
  }
}

updateSidebarForScreenSize();

document.addEventListener("DOMContentLoaded", updateSidebarForScreenSize);

window.addEventListener("resize", updateSidebarForScreenSize);

function closeSidebar() {
  sidebar.style.transform = "translateX(-100%)";
  if (overlay) {
    overlay.style.opacity = "0";
    setTimeout(() => (overlay.style.display = "none"), 300);
  }
}

function openSidebar() {
  sidebar.style.transform = "translateX(0)";
  if (overlay && window.innerWidth < 1024) {
    overlay.style.display = "block";
    setTimeout(() => (overlay.style.opacity = "1"), 10);
  }
}

menuBtn.onclick = function () {
  if (sidebar.style.transform === "translateX(-100%)") {
    openSidebar();
  } else {
    closeSidebar();
  }
};

closeBtn.onclick = closeSidebar;
if (overlay) {
  overlay.onclick = closeSidebar;
}

// Close sidebar when navigating on mobile
function closeSidebarOnMobile() {
  if (window.innerWidth < 1024) {
    closeSidebar();
  }
}

// Add this function to your navigation click handlers
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", closeSidebarOnMobile);
});

/**
 * ========================================
 * API SERVICES
 * ========================================
 */
class APIServiceForMeals {
  constructor() {
    this.baseUrl = "https://nutriplan-api.vercel.app/api/meals";
  }

  async fetchAllMeals() {
    try {
      const res = await fetch(`${this.baseUrl}/random?count=25`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      return data.results;
    } catch (error) {
      console.error("Fetch error:", error);
      throw error;
    }
  }

  async fetchAllCategories() {
    try {
      let res = await fetch(`${this.baseUrl}/categories`);
      if (!res.ok) {
        throw new Error("Failed to fetch categories data");
      }
      let dataCat = await res.json();
      return dataCat.results;
    } catch (error) {
      console.log(`error getting categories`, error);
      throw error;
    }
  }

  async fetchAllAreas() {
    try {
      let res = await fetch(`${this.baseUrl}/areas`);
      if (!res.ok) {
        throw new Error("Failed to fetch areas data");
      }
      let dataArea = await res.json();
      return dataArea.results;
    } catch (error) {
      console.log(`error getting areas`, error);
      throw error;
    }
  }
  async searchMeals(query) {
    try {
      let res = await fetch(
        `${this.baseUrl}/search?q=${query}&page=1&limit=25`,
      );
      if (!res.ok) {
        throw new Error("Failed to fetch serached data");
      }
      let dataSearched = await res.json();
      return dataSearched.results;
    } catch (error) {
      console.log(`error getting searched data`, error);
      throw error;
    }
  }
  async fetchMealById(id) {
    try {
      let res = await fetch(`${this.baseUrl}/${id}`);
      if (!res.ok) throw new Error("Failed to fetch meal");

      let data = await res.json();
      return data.result;
    } catch (error) {
      console.log(`error getting this meal`, error);
      throw error;
    }
  }
  async fetchMealsByCategory(category) {
    try {
      let res = await fetch(
        `${this.baseUrl}/filter?category=${category}&page=1&limit=25`,
      );
      let data = await res.json();
      // console.log(data.results);
      return data.results;
    } catch (error) {
      console.log(`error getting meals by category`, error);
      throw error;
    }
  }
  async fetchMealsByArea(area) {
    try {
      let res = await fetch(
        `${this.baseUrl}/filter?area=${area}&page=1&limit=25`,
      );
      let data = await res.json();
      // console.log(data.results);
      return data.results;
    } catch (error) {
      console.log(`error getting meals by area`, error);
      throw error;
    }
  }
}
class APIServiceForNutrients {
  constructor() {
    this.apiKey = `9ltoAi2tPqfMQCsf4Mf8kG5bePuDPXGUUmZJUWtQ`;
  }
  async analyzeNutrients(body) {
    try {
      const res = await fetch(
        `https://nutriplan-api.vercel.app/api/nutrition/analyze`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": this.apiKey,
          },
          body: JSON.stringify(body),
        },
      );
      if (!res.ok) throw new Error("Failed to analyze nutrients");
      const data = await res.json();
      console.log(data.data);

      return data.data;
    } catch (error) {
      console.log("error in analyzing nutrients", error);
      throw error;
    }
  }
}
class APIServiceForProducts {
  constructor() {
    this.baseUrl = `https://nutriplan-api.vercel.app/api/products/`;
  }
  async fetchProductsBySearch(query) {
    try {
      const res = await fetch(
        `${this.baseUrl}search?q=${query}&page=1&limit=24`,
      );
      const products = await res.json();

      return products.results;
    } catch (error) {
      console.log("error in searching the products", error);
      throw error;
    }
  }
  async fetchProductsByBarcode(barcode) {
    try {
      const res = await fetch(`${this.baseUrl}barcode/${barcode}`);
      const products = await res.json();
      return products.result;
    } catch (error) {
      console.log("error in searching the products", error);
      throw error;
    }
  }
  async fetchProductCategories() {
    try {
      const res = await fetch(`${this.baseUrl}categories`);
      const categories = await res.json();
      return categories.results;
    } catch (error) {
      console.log("error in fetching product categories", error);
      throw error;
    }
  }
  async fetchProductsByCategory(category) {
    try {
      const res = await fetch(`${this.baseUrl}category/${category}`);
      const products = await res.json();
      // console.log(products);

      return products.results;
    } catch (error) {
      console.log("error in fetching products by category", error);
      throw error;
    }
  }
}

const api = new APIServiceForMeals();
const apiProducts = new APIServiceForProducts();
const apiNutrients = new APIServiceForNutrients();

/**
 * ========================================
 * MEALS PAGE - UI FUNCTIONS
 * ========================================
 */
function displayListView(allMeals) {
  gridContainer.innerHTML = "";
  allMeals.forEach((meal) => {
    // console.log(meal);

    gridContainer.innerHTML += `
  <div 
    class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-row h-40" 
    data-meal-id="${meal.id}"
  >
    <div class="relative overflow-hidden w-48 h-full">
          <img 
            class="w-full object-cover group-hover:scale-110 transition-transform duration-500 h-full" 
        src="${meal.thumbnail}" 
        alt="${meal.name}"
        loading="lazy"
      />
    <div class="absolute bottom-3 left-3 flex gap-2 hidden">
      <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg">
        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
        ${meal.category}
      </span>
      <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg">
        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
        ${meal.area}
      </span>
    </div>
  </div>
  <div class="p-4">
  <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">${meal.name}</h3>
  <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                   ${meal.instructions[0].slice(0, 51)}...
  </p>
  <div class="flex items-center justify-between text-xs">
  <span class="font-semibold text-gray-900">
    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
    ${meal.category}
  </span>
  <span class="font-semibold text-gray-500">
    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
    ${meal.area}
  </span>
</div>
</div>
</div>`;
  });
}
function displayMeal(allMeals) {
  gridContainer.innerHTML = "";
  allMeals.forEach((meal) => {
    gridContainer.innerHTML += `            <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  id="mealImage"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.thumbnail}"
                  alt="${meal.name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meal.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${meal.instructions[0]}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.area}
                  </span>
                </div>
              </div>
            </div>`;
  });
}
function displayCat(allCat) {
  let gridCat = document.getElementById("categories-grid");
  gridCat.innerHTML = "";
  allCat.forEach((cat) => {
    gridCat.innerHTML += `
    <div
              class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${cat.name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid fa-drumstick-bite"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${cat.name}</h3>
                </div>
              </div>
            </div>
    `;
  });
}
let allAreasArray = [];
function displayArea(allArea, selectedArea = "All Recipes") {
  let gridArea = document.getElementById("areas-grid");
  gridArea.innerHTML = `<button
              class="btnArea px-4 py-2 ${selectedArea === "All Recipes" ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"} rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
            >
              All Recipes
            </button>`;
  allArea.forEach((area) => {
    gridArea.innerHTML += `
            <button
              class="btnArea px-4 py-2 ${selectedArea === area.name ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"} rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
            >
              ${area.name}
            </button>
        `;
  });
}
function displaySingleMeal(meal, nutrients) {
  const backBtn = document.getElementById("back-to-meals-btn");
  backBtn.addEventListener("click", () => {
    showPage("mealsRecipesContainer");
  });

  const mealImg = document.getElementById("mealImg");
  mealImg.src = meal.thumbnail;
  mealImg.alt = meal.name;

  const mealDetails = document.getElementById("mealDetails");
  mealDetails.innerHTML = `<span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${meal.area}</span
                  >`;

  const mealTitle = document.querySelector(".mealTitle");
  mealTitle.textContent = meal.name;

  const servingNum = document.getElementById("hero-servings");
  console.log(servingNum);

  servingNum.textContent = nutrients["servings"] + " servings";

  const calPerServing = document.getElementById("hero-calories");
  calPerServing.textContent = nutrients["perServing"].calories + " cal/serving";

  const ingredientsCount = document.querySelector("span.ingredientsCount");
  ingredientsCount.textContent = `${meal["ingredients"].length} items`;

  const ingredientsName = document.querySelector("div.ingredientsName");
  ingredientsName.innerHTML = "";
  for (let index = 0; index < meal["ingredients"].length; index++) {
    const element = meal["ingredients"][index];
    ingredientsName.innerHTML += `<div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${element.measure}</span> ${element.ingredient}
                    </span>
                  </div>`;
  }

  const instructionsDetails = document.querySelector("div.instructionsDetails");
  instructionsDetails.innerHTML = "";

  for (let index = 0; index < meal["instructions"].length; index++) {
    const element = meal["instructions"][index];
    instructionsDetails.innerHTML += `<div
                    class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div
                      class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
                    >
                      ${index + 1}
                    </div>
                    <p class="text-gray-700 leading-relaxed pt-2">
                      ${element}
                    </p>
                  </div>`;
  }

  const getYoutubeEmbedUrl = (url) => {
    if (!url) return "";
    return url.replace("watch?v=", "embed/");
  };
  const youtubeLink = document.querySelector("iframe");
  youtubeLink.src = getYoutubeEmbedUrl(meal.youtube);
  //nutritions
  const totalMacro =
    nutrients["perServing"].protein +
    nutrients["perServing"].carbs +
    nutrients["perServing"].fat +
    nutrients["perServing"].fiber +
    nutrients["perServing"].sugar;
  const proteinWidth = (nutrients["perServing"].protein / totalMacro) * 100;
  const carbsWidth = (nutrients["perServing"].carbs / totalMacro) * 100;
  const fatWidth = (nutrients["perServing"].fat / totalMacro) * 100;
  const fiberWidth = (nutrients["perServing"].fiber / totalMacro) * 100;
  const sugarWidth = (nutrients["perServing"].sugar / totalMacro) * 100;

  const nutrientsFacts = document.getElementById("nutrition-facts-container");
  nutrientsFacts.innerHTML = `
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutrients["perServing"].calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutrients["totals"].calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrients["perServing"].protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: ${proteinWidth}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrients["perServing"].carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${carbsWidth}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrients["perServing"].fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${fatWidth}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrients["perServing"].fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${fiberWidth}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrients["perServing"].sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${sugarWidth}%"
                      ></div>
                    </div>
                  </div>`;
  const modalLog = document.getElementById("modal-log");
  const logMealBtn = document.getElementById("log-meal-btn");
  logMealBtn.addEventListener("click", () => {
    modalLog.classList.remove("hidden");
  });

  const mealImage = document.getElementById("singleMealImage");
  mealImage.src = meal.thumbnail;
  mealImage.alt = meal.name;

  const mealName = document.getElementById("mealName");
  mealName.textContent = meal.name;

  const mealCalories = document.getElementById("modal-calories");
  mealCalories.textContent = `${nutrients["perServing"].calories} `;
  const mealProtein = document.getElementById("modal-protein");
  mealProtein.textContent = `${nutrients["perServing"].protein}g`;
  const mealCarbs = document.getElementById("modal-carbs");
  mealCarbs.textContent = `${nutrients["perServing"].carbs}g`;
  const mealFat = document.getElementById("modal-fat");
  mealFat.textContent = `${nutrients["perServing"].fat}g`;

  document.getElementById("cancel-log-meal").addEventListener("click", () => {
    document.getElementById("modal-log").classList.add("hidden");
  });

  // Servings controls
  const servingsInput = document.getElementById("meal-servings");
  const decreaseBtn = document.getElementById("decrease-servings");
  const increaseBtn = document.getElementById("increase-servings");

  decreaseBtn.addEventListener("click", () => {
    const current = parseFloat(servingsInput.value);
    if (current > 0.5) {
      servingsInput.value = (current - 0.5).toFixed(1);
    }
  });

  increaseBtn.addEventListener("click", () => {
    const current = parseFloat(servingsInput.value);
    if (current < 10) {
      servingsInput.value = current + 0.5;
    }
  });
  // document.getElementById("confirm-log-meal").addEventListener("click", () => {
  //   const servings = parseFloat(
  //     document.getElementById("meal-servings").value || 1,
  //   );

  //   foodLogManager.addItem({
  //     name: document.getElementById("mealName").textContent,
  //     type: "Meal",
  //     image: document.getElementById("singleMealImage").src,
  //     servings: servings,
  //     nutrients: {
  //       calories: Math.round(nutrients.perServing.calories * servings),
  //       protein: +(nutrients.perServing.protein * servings).toFixed(1),
  //       carbs: +(nutrients.perServing.carbs * servings).toFixed(1),
  //       fat: +(nutrients.perServing.fat * servings).toFixed(1),
  //     },
  //   });

  //   document.getElementById("modal-log").classList.add("hidden");
  // });

  showPage("meal-details");
}

/**
 * ========================================
 * MEALS PAGE - INITIALIZATION
 * ========================================
 */
let currentMeals = [];

// List view
listViewBtn.addEventListener("click", () => {
  if (!currentMeals.length) return;
  gridContainer.classList.remove("grid-cols-4", "gap-5");
  gridContainer.classList.add("grid-cols-2", "gap-4");
  listViewBtn.classList.add("bg-white", "shadow-sm", "rounded-md");
  gridViewBtn.classList.remove("bg-white", "shadow-sm", "rounded-md");
});
displayListView(currentMeals);

// Grid view
gridViewBtn.addEventListener("click", () => {
  if (!currentMeals.length) return;
  gridContainer.classList.add("grid-cols-4", "gap-5");
  gridContainer.classList.remove("grid-cols-2", "gap-4");
  gridViewBtn.classList.add("bg-white", "shadow-sm", "rounded-md");
  listViewBtn.classList.remove("bg-white", "shadow-sm", "rounded-md");
});
displayMeal(currentMeals);

async function initHomePage() {
  try {
    showLoading(gridContainer);

    const meals = await api.fetchAllMeals();

    if (!meals || meals.length === 0) {
      showEmpty(
        gridContainer,
        "fa-utensils",
        "No recipes available",
        "Please try again later",
      );
      return;
    }
    currentMeals = meals;
    displayMeal(currentMeals);

    showLoading(catGrid);

    const categories = await api.fetchAllCategories();
    displayCat(categories.slice(0, 12));

    showLoading(areaGrid);

    const areas = await api.fetchAllAreas();
    allAreasArray = areas;
    displayArea(areas, "All Recipes");
  } catch (error) {
    console.error("Error initializing home page:", error);
    showError(
      gridContainer,
      "Failed to load recipes. Please refresh the page.",
    );
  } finally {
    loadingOverlay.classList.add("opacity-0");
    setTimeout(() => {
      loadingOverlay.classList.add("hidden");
    }, 500);
  }
}

/**
 * ========================================
 * MEALS PAGE - EVENT HANDLERS
 * ========================================
 */
let searchTimeout;

searchInput.addEventListener("input", async () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(async () => {
    showLoading(gridContainer);

    try {
      const meals = await api.searchMeals(searchInput.value);
      if (!meals?.length) {
        showEmpty(gridContainer, "fa-search", "No results");
      } else {
        displayMeal(meals);
      }
    } catch (error) {
      showError(gridContainer);
    }
  }, 400);
});
catGrid.addEventListener("click", async (e) => {
  const btn = e.target.closest(".category-card");
  if (!btn) return;

  showLoading(gridContainer);
  try {
    const category = btn.dataset.category;
    const meals = await api.fetchMealsByCategory(category);

    if (!meals?.length) {
      showEmpty(gridContainer, "fa-utensils", `No ${category} recipes`);
    } else {
      displayMeal(meals);
      recipesCount.innerHTML = `Showing ${meals.length} ${category} recipes`;
    }
  } catch (error) {
    showError(gridContainer, "Failed to load category");
  }
});

areaGrid.addEventListener("click", async (e) => {
  const btn = e.target.closest(".btnArea");
  if (!btn) return;

  const area = btn.textContent.trim();
  showLoading(gridContainer);

  try {
    let meals;
    if (area === "All Recipes") {
      meals = await api.fetchAllMeals();
    } else {
      meals = await api.fetchMealsByArea(area);
    }

    if (!meals || meals.length === 0) {
      showEmpty(gridContainer, "fa-globe", `No ${area} recipes`);
      return;
    }

    displayArea(allAreasArray, area);
    displayMeal(meals);
    recipesCount.innerHTML = `Showing ${meals.length} ${area} recipes`;
  } catch (error) {
    showError(gridContainer, "Failed to load meals");
  }
});

gridContainer.addEventListener("click", async (e) => {
  const card = e.target.closest(".recipe-card");
  if (!card) return;

  const mealId = card.dataset.mealId;

  showAppLoading();
  try {
    const singleMeal = await api.fetchMealById(mealId);
    let body = {
      recipeName: singleMeal.name,
      ingredients: singleMeal.ingredients.map(
        (ing) => `${ing.measure} ${ing.ingredient}`,
      ),
    };
    const nutrientsDetails = await apiNutrients.analyzeNutrients(body);
    console.log(singleMeal, nutrientsDetails);

    await displaySingleMeal(singleMeal, nutrientsDetails);
    hideAppLoading();
  } catch (error) {
    hideAppLoading();
    (showPage("meal-details"), console.error(error));
    showError(
      mealDetailsContainer,
      "Failed to load meal details. Please try again.",
    );
  }
});

btnViewAll.addEventListener("click", async () => {
  const gridCat = document.getElementById("categories-grid");
  try {
    showLoading(gridCat);
    const categories = await api.fetchAllCategories();
    if (categories && categories.length > 0) {
      displayCat(categories);
    } else {
      showEmpty(gridCat, "fa-list", "No categories available");
    }
  } catch (error) {
    showError(gridCat, "Failed to load categories");
  }
});

/**
 * ========================================
 * PRODUCTS PAGE - UI FUNCTIONS
 * ========================================
 */
function displayProducts(products) {
  const productsGrid = document.getElementById("products-grid");
  productsGrid.innerHTML = "";
  for (let i = 0; i < products.length; i++) {
    productsGrid.innerHTML += `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${products[i].barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${products[i].image}"
                    alt="${products[i].name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score ${products[i].nutritionGrade}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                  ${products[i].novaGroup}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${products[i].brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${products[i].name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>${products[i].nutrients.fiber}gm</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${products[i].nutrients.calories}</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${products[i].nutrients["protein"]}</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${products[i].nutrients["carbs"]}</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${products[i].nutrients["fat"]}</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${products[i].nutrients["sugar"]}</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
  }
}
function displayProductCategories(categories) {
  const categoryProduct = document.getElementById("product-categories");
  categoryProduct.innerHTML = "";
  categories.forEach((cat) => {
    categoryProduct.innerHTML += `<button
                class="product-category-btn px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all"
              >
                <i class="fa-solid fa-cookie mr-1.5"></i>${cat.name}
              </button>`;
  });
}
function displayProductDetails(product) {
  console.log(product);

  productDetailModal.classList.remove("hidden");
  const productImage = document.getElementById("product-image-modal");
  productImage.src = product.image;
  productImage.alt = product.name;
  const productName = document.getElementById("product-name-modal");
  productName.textContent = product.name;
  const productBrand = document.getElementById("product-brand-modal");
  productBrand.textContent = product.brand;
  const productNovaGroup = document.getElementById("NovaGroup");
  const productNutritionGrade = document.getElementById("nutriGrade");
  const productNutritionGradeText = document.getElementById("nutriGradeText");

  productNovaGroup.textContent = product.novaGroup;

  if (product.nutritionGrade == "unknown" || !product.nutritionGrade) {
    productNutritionGrade.textContent = "";
  } else {
    productNutritionGrade.textContent = product.nutritionGrade.toUpperCase();
  }

  if (product.nutritionGrade == "A") {
    productNutritionGradeText.textContent = "Excellent";
  } else if (product.nutritionGrade == "B") {
    productNutritionGradeText.textContent = "Very Good";
  } else if (product.nutritionGrade == "C") {
    productNutritionGradeText.textContent = "Good";
  } else if (product.nutritionGrade == "D") {
    productNutritionGradeText.textContent = "Poor";
  } else if (product.nutritionGrade == "E") {
    productNutritionGradeText.textContent = "Very Poor";
  } else {
    productNutritionGradeText.textContent = "";
  }

  const nutrients = product.nutrients || {};
  const protein = nutrients.protein || 0;
  const carbs = nutrients.carbs || 0;
  const fat = nutrients.fat || 0;
  const sugar = nutrients.sugar || 0;
  const fiber = nutrients.fiber || 0;
  const calories = nutrients.calories || product.calories || 0;

  const totalMacro = protein + carbs + fat + fiber + sugar || 1;
  const proteinWidth = (protein / totalMacro) * 100;
  const carbsWidth = (carbs / totalMacro) * 100;
  const fatWidth = (fat / totalMacro) * 100;
  const sugarWidth = (sugar / totalMacro) * 100;

  const closeBtn = document.querySelectorAll(".close-product-modal");
  closeBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      productDetailModal.classList.add("hidden");
    });
  });

  const NutritionFacts = document.getElementById("NutritionFacts");
  NutritionFacts.innerHTML = `<h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="text-emerald-600 fas fa-utensils">
                        </i>
                        Nutrition Facts
                        <span class="text-sm font-normal text-gray-500">(per 100g)</span>
                    </h3>
                    <div class="text-center mb-4 pb-4 border-b border-emerald-200">
                        <p class="nutDetails text-4xl font-bold text-gray-900">${calories}</p>
                        <p class="text-sm text-gray-500">Calories</p>
                    </div>
                    <div class="grid grid-cols-4 gap-4">
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-emerald-500 h-2 rounded-full" style="width: ${proteinWidth}%"></div>
                            </div>
                            <p class="nutDetails text-lg font-bold text-emerald-600">${protein}g</p>
                            <p class="text-xs text-gray-500">Protein</p>
                        </div>
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-blue-500 h-2 rounded-full" style="width: ${carbsWidth}%"></div>
                            </div>
                            <p class="nutDetails text-lg font-bold text-blue-600">${carbs}g</p>
                            <p class="text-xs text-gray-500">Carbs</p>
                        </div>
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-purple-500 h-2 rounded-full" style="width: ${fatWidth}%"></div>
                            </div>
                            <p class="nutDetails text-lg font-bold text-purple-600">${fat}g</p>
                            <p class="text-xs text-gray-500">Fat</p>
                        </div>
                        <div class="text-center">
                            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                                <div class="bg-orange-500 h-2 rounded-full" style="width: ${sugarWidth}%"></div>
                            </div>
                            <p class="nutDetails text-lg font-bold text-orange-600">${sugar}g</p>
                            <p class="text-xs text-gray-500">Sugar</p>
                        </div>
                    </div>
                    <div class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200">
                        <div class="text-center">
                            <p class="nutDetails text-sm font-semibold text-gray-900">0.5g</p>
                            <p class="text-xs text-gray-500">Saturated Fat</p>
                        </div>
                        <div class="text-center">
                            <p class="nutDetails text-sm font-semibold text-gray-900">${fiber}g</p>
                            <p class="text-xs text-gray-500">Fiber</p>
                        </div>
                        <div class="text-center">
                            <p class="nutDetails text-sm font-semibold text-gray-900">0.26g</p>
                            <p class="text-xs text-gray-500">Salt</p>
                        </div>
                    </div>`;
}
/**
 * ========================================
 * PRODUCTS PAGE - INITIALIZATION
 * ========================================
 */
async function initProductsPage() {
  const productCategories = document.getElementById("product-categories");
  const productsGrid = document.getElementById("products-grid");
  if (!productCategories || !productsGrid) {
    console.warn("Products page DOM not ready");
    return;
  }
  try {
    const categories = await apiProducts.fetchProductCategories();
    displayProductCategories(categories);
  } catch (error) {
    console.error("Failed to load product categories", error);
  }
}

/**
 * ========================================
 * PRODUCTS PAGE - EVENT HANDLERS
 * ========================================
 */
searchBtn.addEventListener("click", async () => {
  const query = searchInputProducts.value.trim();

  if (!query) {
    alert("Please enter a product name");
    return;
  }

  try {
    showLoading(productsGrid);
    const products = await apiProducts.fetchProductsBySearch(
      searchInputProducts.value,
    );
    if (!products || products.length === 0) {
      showEmpty(
        productsGrid,
        "fa-barcode",
        "No products found",
        `No results for "${query}"`,
      );
    } else {
      displayProducts(products);
    }
  } catch (error) {
    showError(productsGrid, "Failed to search products");
  }
});

lookUpBtn.addEventListener("click", async () => {
  const barcode = barcodeInput.value.trim();

  if (!barcode) {
    alert("Please enter a barcode number");
    return;
  }

  try {
    showLoading(productsGrid);
    const product = await apiProducts.fetchProductsByBarcode(barcode);

    if (!product) {
      showEmpty(
        productsGrid,
        "fa-barcode",
        "Product not found",
        `No product found with barcode "${barcode}"`,
      );
    } else {
      displayProducts([product]);
    }
  } catch (error) {
    showError(productsGrid, "Product not found. Please check the barcode.");
  }
});

productsGrid.addEventListener("click", async (e) => {
  const card = e.target.closest(".product-card");
  console.log(card);

  if (!card) return;

  const barcode = card.dataset.barcode;

  try {
    const product = await apiProducts.fetchProductsByBarcode(barcode);
    displayProductDetails(product);
  } catch (error) {
    console.error("Failed to load product details", error);
    alert("Failed to load product details. Please try again.");
  }
});

productCategories.addEventListener("click", async (e) => {
  const btn = e.target.closest(".product-category-btn");

  if (!btn) return;
  const category = btn.textContent.trim();

  try {
    showLoading(productsGrid);
    const products = await apiProducts.fetchProductsByCategory(category);

    if (!products || products.length === 0) {
      showEmpty(
        productsGrid,
        "fa-box-open",
        `No products found in ${category}`,
      );
    } else {
      displayProducts(products);
    }
  } catch (error) {
    showError(productsGrid, "Failed to load products by category");
  }
});
/**
 * ========================================
 * FOOD LOG - LOCAL STORAGE MANAGEMENT
 * ========================================
 */

class FoodLogManager {
  constructor() {
    this.storageKey = "foodLogItems";
    this.defaultGoals = {
      calories: 2000,
      protein: 50,
      carbs: 250,
      fat: 65,
    };
  }
  foodLog = [];
  getFoodLog() {
    const data = localStorage.getItem(this.storageKey);
    this.foodLog = data ? JSON.parse(data) : [];
    return this.foodLog;
  }
  getTodayItems() {
    const allItems = this.getFoodLog();
    const today = new Date().toDateString();
    return allItems.filter((item) => item.date === today);
  }
  addItem(item) {
    const newItem = {
      id: Date.now().toString(),
      ...item,
      date: new Date().toDateString(),
    };
    this.foodLog.push(newItem);
    localStorage.setItem(this.storageKey, JSON.stringify(this.foodLog));
  }
  removeItem(id) {
    const filtered = this.foodLog.filter((item) => item.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    this.foodLog = filtered;
  }

  clearToday() {
    const today = new Date().toDateString();
    const filtered = this.foodLog.filter((item) => item.date !== today);
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
    this.foodLog = filtered;
  }

  calculateTodayTotals() {
    const items = this.getTodayItems();
    let totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
    };

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const nutrients = item.nutrients || {};

      totals.calories += nutrients.calories || 0;
      totals.protein += nutrients.protein || 0;
      totals.carbs += nutrients.carbs || 0;
      totals.fat += nutrients.fat || 0;
      totals.fiber += nutrients.fiber || 0;
      totals.sugar += nutrients.sugar || 0;
    }
    return totals;
  }
  getWeeklyData() {
    const allItems = this.getFoodLog();
    const weekData = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toDateString();

      const dayItems = allItems.filter((item) => item.date === dateStr);
      let dayCalories = 0;

      dayItems.forEach((item) => {
        dayCalories += item.nutrients.calories || 0;
      });

      weekData.push({
        date: dateStr,
        day: date.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: date.getDate(),
        calories: Math.round(dayCalories),
        items: dayItems.length,
      });
    }

    return weekData;
  }
}
const foodLogManager = new FoodLogManager();

/**
 * ========================================
 * FOOD LOG - UI FUNCTIONS
 * ========================================
 */

function updateFoodLogDate() {
  const dateElement = document.getElementById("foodlog-date");
  const today = new Date();
  const options = { weekday: "long", month: "short", day: "numeric" };
  dateElement.textContent = today.toLocaleDateString("en-US", options);
}

function renderProgressBars() {
  const totals = foodLogManager.calculateTodayTotals();

  const foodlogNutrients = document.getElementById("progressBar");
  foodlogNutrients.innerHTML = `
              <!-- Calories Progress -->
              <div class="bg-emerald-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700"
                    >Calories</span
                  >
                  <span class="text-sm text-gray-500">${totals.calories} / 2000 kcal</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-emerald-500 h-2.5 rounded-full"
                    style="width:${Math.min((totals.calories / 2000) * 100, 100)}%"
                  ></div>
                </div>
              </div>
              <!-- Protein Progress -->
              <div class="bg-blue-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700"
                    >Protein</span
                  >
                  <span class="text-sm text-gray-500">${totals.protein} / 50 g</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-blue-500 h-2.5 rounded-full"
                    style="width: ${Math.min((totals.protein / 50) * 100, 100)}%"
                  ></div>
                </div>
              </div>
              <!-- Carbs Progress -->
              <div class="bg-amber-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700">Carbs</span>
                  <span class="text-sm text-gray-500">${totals.carbs} / 250 g</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-amber-500 h-2.5 rounded-full"
                    style="width: ${Math.min((totals.carbs / 250) * 100, 100)}%"
                  ></div>
                </div>
              </div>
              <!-- Fat Progress -->
              <div class="bg-purple-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-semibold text-gray-700">Fat</span>
                  <span class="text-sm text-gray-500">${totals.fat} / 65 g</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    class="bg-purple-500 h-2.5 rounded-full"
                    style="width: ${Math.min((totals.fat / 65) * 100, 100)}%"
                  ></div>
                </div>
              </div>`;
}

function renderLoggedItems() {
  const items = foodLogManager.getTodayItems();
  // console.log(items);

  const container = document.getElementById("logged-items-list-var");
  const clearBtn = document.getElementById("clear-foodlog");
  const loggedCount = document.getElementById("logged-count");
  const empty = document.getElementById("logged-items-empty");

  loggedCount.textContent = `Logged Items (${items.length})`;

  clearBtn.style.display = items.length > 0 ? "block" : "none";

  if (items.length === 0) {
    // empty.classList.remove("hidden");
    // return;
    container.innerHTML = ` <div
                  id="logged-items-empty"
                  class="text-center py-8 text-gray-500"
                >
                  <i
                    class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                  ></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm">
                    Add meals from the Meals page or scan products
                  </p>
                  <div class="flex justify-center gap-3 mt-3">
                        <a onclick="changePage('mealsRecipesContainer')" class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all">
                            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-plus" data-prefix="fas" data-icon="plus" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"></path></svg></i>
                            Browse Recipes
                        </a>
                        <a onclick="changePage('products-section')" class="nav-link inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                            <i data-fa-i2svg=""><svg class="svg-inline--fa fa-barcode" data-prefix="fas" data-icon="barcode" role="img" viewBox="0 0 448 512" aria-hidden="true" data-fa-i2svg=""><path fill="currentColor" d="M32 32C14.3 32 0 46.3 0 64L0 448c0 17.7 14.3 32 32 32s32-14.3 32-32L64 64c0-17.7-14.3-32-32-32zm88 0c-13.3 0-24 10.7-24 24l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24zm72 32l0 384c0 17.7 14.3 32 32 32s32-14.3 32-32l0-384c0-17.7-14.3-32-32-32s-32 14.3-32 32zm208-8l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24zm-96 0l0 400c0 13.3 10.7 24 24 24s24-10.7 24-24l0-400c0-13.3-10.7-24-24-24s-24 10.7-24 24z"></path></svg></i>
                            Scan Product
                        </a>
                    </div>
                    
                </div>`;
    return;
  }
  // empty.classList.add("hidden");
  container.innerHTML = items.map((item) => {
    const time = new Date(item.timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const nutrients = item.nutrients || {};

    return `
      <div class="flex items-center gap-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
        <img src="${item.image}" alt="${item.name}" 
             class="w-16 h-16 rounded-lg object-cover">
        
        <div class="flex-1">
          <h4 class="font-semibold text-gray-900">${item.name}</h4>
          <p class="text-xs text-gray-500">
            ${item.servings || 1} servings • ${item.type === "meal" ? "Recipe" : "Product"} • ${time}
          </p>
        </div>

        <div class="flex items-center gap-4 text-sm">
          <div class="text-center">
            <p class="font-bold text-emerald-600">${Math.round(nutrients.calories || 0)}</p>
            <p class="text-xs text-gray-500">kcal</p>
          </div>
          <div class="text-center">
            <p class="font-bold text-blue-600">${Math.round(nutrients.protein || 0)}g</p>
            <p class="text-xs text-gray-500">P</p>
          </div>
          <div class="text-center">
            <p class="font-bold text-amber-600">${Math.round(nutrients.carbs || 0)}g</p>
            <p class="text-xs text-gray-500">C</p>
          </div>
          <div class="text-center">
            <p class="font-bold text-purple-600">${Math.round(nutrients.fat || 0)}g</p>
            <p class="text-xs text-gray-500">F</p>
          </div>
        </div>

        <button class="remove-item-btn text-red-500 hover:text-red-600 p-2" 
                data-item-id="${item.id}">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  });

  container.querySelectorAll(".remove-item-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const itemId = e.currentTarget.dataset.itemId;
      foodLogManager.removeItem(itemId);
      refreshFoodLog();
    });
  });
}

function renderWeeklyOverview() {
  const weeklyData = foodLogManager.getWeeklyData();
  const container = document.getElementById("weekly-chart");
  let totalCalories = 0;
  let totalItems = 0;
  let daysOnGoal = 0;
  let daysWithData = 0;

  container.innerHTML = `
    <div class="grid grid-cols-7 gap-2 w-full">
      ${weeklyData
        .map((day) => {
          const todayStr = new Date().toDateString();
          let isToday = day.date === todayStr;
          totalCalories += day.calories;
          totalItems += day.items;
          if (day.items > 0) {
            daysWithData++;
          }

          if (
            day.calories > 0 &&
            day.calories <= foodLogManager.defaultGoals.calories
          ) {
            daysOnGoal++;
          }
          return `
            <div class="text-center ${
              isToday ? "bg-indigo-50 rounded-xl p-3" : "p-3"
            }">
              <p class="text-xs text-gray-500 mb-1">${day.day}</p>

              <p class="text-lg font-bold ${
                isToday ? "text-indigo-600" : "text-gray-900"
              }">
                ${day.dayNum}
              </p>
              <p class="text-sm font-bold ${
                isToday ? "text-indigo-600" : "text-gray-700"
              }">
                ${day.calories}
              </p>

              <p class="text-xs text-gray-500">kcal</p>
              <p class="text-xs text-gray-400 mt-1">
                ${day.items || 0} items
              </p>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
  const weekAverage =
    daysWithData > 0 ? Math.round(totalCalories / daysWithData) : 0;
  const weeklyAverage = document.getElementById("weeklyAverage");
  weeklyAverage.innerHTML = `${weekAverage}`;

  const weeklyItems = document.getElementById("weeklyItems");
  weeklyItems.innerHTML = `${totalItems}`;

  const daysGoal = document.getElementById("daysOnGoal");
  daysGoal.textContent = `${daysOnGoal}`;
}
function refreshFoodLog() {
  updateFoodLogDate();
  renderProgressBars();
  renderLoggedItems();
  renderWeeklyOverview();
}

/**
 * ========================================
 * FOOD LOG - EVENT HANDLERS
 * ========================================
 */

document.getElementById("clear-foodlog").addEventListener("click", () => {
  Swal.fire({
    title: "Clear Today's Log?",
    text: "This will remove all logged food items for today.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, clear it!",
  }).then((result) => {
    if (result.isConfirmed) {
      foodLogManager.clearToday();
      refreshFoodLog();

      Swal.fire({
        title: "Cleared!",
        text: "Your food log has been cleared.",
        icon: "success",
      });
    }
  });
});

/**
 * ========================================
 * INTEGRATION WITH MEALS & PRODUCTS
 * ========================================
 */
document.getElementById("confirm-log-meal").addEventListener("click", () => {
  const servings = parseFloat(document.getElementById("meal-servings").value);
  const mealName = document.getElementById("mealName").textContent;
  const mealImage = document.getElementById("singleMealImage").src;
  const calories = parseFloat(
    document.getElementById("modal-calories").textContent,
  );
  const protein = parseFloat(
    document.getElementById("modal-protein").textContent,
  );
  const carbs = parseFloat(document.getElementById("modal-carbs").textContent);
  const fat = parseFloat(document.getElementById("modal-fat").textContent);

  foodLogManager.addItem({
    type: "meal",
    name: mealName,
    image: mealImage,
    servings: servings,
    nutrients: {
      calories: calories * servings,
      protein: protein * servings,
      carbs: carbs * servings,
      fat: fat * servings,
    },
  });
  refreshFoodLog();

  document.getElementById("modal-log").classList.add("hidden");
});

document.querySelector(".add-product-to-log").addEventListener("click", () => {
  const productName = document.getElementById("product-name-modal").textContent;
  const productImage = document.getElementById("product-image-modal").src;
  const productBrand = document.getElementById(
    "product-brand-modal",
  ).textContent;

  const nutrientElements = document.querySelectorAll(
    "#NutritionFacts .nutDetails",
  );

  foodLogManager.addItem({
    type: "product",
    name: `${productBrand} ${productName}`,
    image: productImage,
    servings: 1,
    nutrients: {
      calories: parseFloat(nutrientElements[0].textContent),
      protein: parseFloat(nutrientElements[1].textContent),
      carbs: parseFloat(nutrientElements[2].textContent),
      fat: parseFloat(nutrientElements[3].textContent),
      sugar: parseFloat(nutrientElements[4].textContent),
      fiber: parseFloat(nutrientElements[5].textContent),
    },
  });
  refreshFoodLog();
  productDetailModal.classList.add("hidden");
});

/**
 * ========================================
 * INITIALIZE FOOD LOG ON PAGE LOAD
 * ========================================
 */

function initFoodLog() {
  document.addEventListener("DOMContentLoaded", () => {
    refreshFoodLog();
  });
}

initFoodLog();

/**
 * ========================================
 * APP INITIALIZATION
 * ========================================
 */
initHomePage();
