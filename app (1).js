class Product {
  constructor(id, title, price, category, condition, image, createdAt) {
    this.id = id;
    this.title = title;
    this.price = parseFloat(price);
    this.category = category;
    this.condition = condition;
    this.image = image;
    this.createdAt = createdAt;
  }
}

class ProductModel {
  constructor() {
    const now = new Date();

    this.products = [
      new Product(
        1,
        "Engineering Drawing (ED) Drafter",
        250,
        "B.Tech Books",
        "Good",
        "https://placehold.co/600x400/e2e8f0/475569?text=ED+Drafter",
        new Date(now.getTime() - 1000 * 60 * 60 * 2),
      ),
      new Product(
        2,
        "Milton 15L Water Cooler",
        600,
        "Hostel Essentials",
        "Like New",
        "https://placehold.co/600x400/e2e8f0/475569?text=Water+Cooler",
        new Date(now.getTime() - 1000 * 60 * 60 * 5),
      ),
      new Product(
        3,
        "Hostel Bed Mattress",
        800,
        "Hostel Essentials",
        "Fair",
        "https://placehold.co/600x400/e2e8f0/475569?text=Mattress",
        new Date(now.getTime() - 1000 * 60 * 60 * 24),
      ),
      new Product(
        4,
        "Casio fx-991EX Calculator",
        950,
        "Electronics",
        "Good",
        "https://placehold.co/600x400/e2e8f0/475569?text=Calculator",
        new Date(now.getTime() - 1000 * 60 * 60 * 28),
      ),
      new Product(
        5,
        "Hercules Geared Cycle",
        4500,
        "Cycles",
        "Good",
        "https://placehold.co/600x400/e2e8f0/475569?text=Geared+Cycle",
        new Date(now.getTime() - 1000 * 60 * 60 * 72),
      ),
    ];
    this.currentCategory = "All";
    this.searchQuery = "";
  }

  bindProductListChanged(callback) {
    this.onProductListChanged = callback;
  }

  addProduct(title, price, category, condition, image) {
    const newProduct = new Product(
      this.products.length + 1,
      title,
      price,
      category,
      condition,
      image,
      new Date(),
    );
    this.products.push(newProduct);
    this._commit();
  }

  setCategory(category) {
    this.currentCategory = category;
    this._commit();
  }

  setSearchQuery(query) {
    this.searchQuery = query;
    this._commit();
  }

  getFilteredProducts() {
    return this.products
      .filter((p) => {
        const matchesCategory =
          this.currentCategory === "All" || p.category === this.currentCategory;
        const matchesSearch =
          p.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(this.searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  _commit() {
    if (this.onProductListChanged) {
      this.onProductListChanged(
        this.getFilteredProducts(),
        this.currentCategory,
      );
    }
  }
}

class ProductView {
  constructor() {
    this.grid = document.getElementById("productGrid");
    this.emptyState = document.getElementById("emptyState");
    this.countLabel = document.getElementById("resultCount");
    this.sectionTitle = document.getElementById("sectionTitle");
    this.form = document.getElementById("postAdForm");
    this.modal = document.getElementById("postAdModal");
    this.toast = document.getElementById("toast");

    this.desktopSearch = document.getElementById("searchInput");
    this.mobileSearch = document.getElementById("mobileSearchInput");

    this.defaultImages = {
      "B.Tech Books":
        "https://placehold.co/600x400/e2e8f0/475569?text=B.Tech+Books",
      Electronics:
        "https://placehold.co/600x400/e2e8f0/475569?text=Electronics",
      "Hostel Essentials":
        "https://placehold.co/600x400/e2e8f0/475569?text=Hostel+Essentials",
      Cycles: "https://placehold.co/600x400/e2e8f0/475569?text=Cycles",
      Other: "https://placehold.co/600x400/e2e8f0/475569?text=Item+Image",
    };
  }

  formatDateString(dateObj) {
    return dateObj.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  displayProducts(products, currentCategory) {
    this.grid.innerHTML = "";
    this.countLabel.innerText = `${products.length} item${products.length !== 1 ? "s" : ""}`;
    this.sectionTitle.innerText =
      currentCategory === "All" ? "Fresh Listings" : currentCategory;

    this._updateCategoryButtons(currentCategory);

    if (products.length === 0) {
      this.grid.classList.add("hidden");
      this.emptyState.classList.remove("hidden");
      this.emptyState.classList.add("flex");
    } else {
      this.grid.classList.remove("hidden");
      this.emptyState.classList.add("hidden");
      this.emptyState.classList.remove("flex");

      products.forEach((product) => {
        const card = document.createElement("div");
        card.className =
          "bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 group flex flex-col h-full";

        const imgSrc =
          product.image ||
          this.defaultImages[product.category] ||
          this.defaultImages["Other"];
        const displayDate = this.formatDateString(product.createdAt);

        card.innerHTML = `
                            <div class="relative h-48 overflow-hidden bg-slate-100">
                                <img src="${imgSrc}" alt="${product.title}" onerror="this.onerror=null; this.src='${this.defaultImages["Other"]}';" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                                <div class="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-lg font-bold text-orange-600 shadow-sm">
                                    ₹${product.price.toFixed(0)}
                                </div>
                                <div class="absolute bottom-3 left-3 bg-blue-900/80 backdrop-blur-sm px-2 py-0.5 rounded text-xs text-white font-medium">
                                    ${product.condition}
                                </div>
                            </div>
                            <div class="p-5 flex flex-col flex-grow">
                                <div class="text-xs text-slate-500 mb-1 font-medium flex justify-between">
                                    <span>${product.category}</span>
                                    <span>${displayDate}</span>
                                </div>
                                <h3 class="text-lg font-semibold text-slate-800 mb-2 leading-tight line-clamp-2">${product.title}</h3>
                                <div class="mt-auto pt-4 flex gap-2">
                                    <button class="flex-1 bg-orange-50 text-orange-600 font-medium py-2 rounded-lg hover:bg-orange-100 transition-colors border border-orange-200">Contact</button>
                                </div>
                            </div>
                        `;
        this.grid.appendChild(card);
      });
    }
  }

  _updateCategoryButtons(category) {
    const buttons = document.querySelectorAll(".category-btn");
    buttons.forEach((btn) => {
      if (btn.getAttribute("data-category") === category) {
        btn.classList.remove(
          "bg-blue-800/50",
          "text-white",
          "border-blue-400/30",
        );
        btn.classList.add("bg-white", "text-blue-900", "shadow-sm");
      } else {
        btn.classList.add("bg-blue-800/50", "text-white", "border-blue-400/30");
        btn.classList.remove("bg-white", "text-blue-900", "shadow-sm");
      }
    });
  }

  openModal() {
    this.modal.classList.remove("hidden");
    setTimeout(
      () =>
        this.modal
          .querySelector(".transform")
          .classList.add("modal-enter-active"),
      10,
    );
  }

  closeModal() {
    this.modal
      .querySelector(".transform")
      .classList.remove("modal-enter-active");
    setTimeout(() => {
      this.modal.classList.add("hidden");
      this.form.reset();
    }, 300);
  }

  showToast() {
    this.toast.className = "show";
    setTimeout(() => {
      this.toast.className = this.toast.className.replace("show", "");
    }, 3000);
  }

  bindAddProduct(handler) {
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      const title = document.getElementById("itemTitle").value;
      const price = document.getElementById("itemPrice").value;
      const category = document.getElementById("itemCategory").value;
      const condition = document.getElementById("itemCondition").value;
      const image = document.getElementById("itemImage").value;

      handler(title, price, category, condition, image);

      this.closeModal();
      this.showToast();

      this.desktopSearch.value = "";
      this.mobileSearch.value = "";
    });
  }

  bindSearchInput(handler) {
    const handleSearch = (e) => handler(e.target.value);
    this.desktopSearch.addEventListener("input", handleSearch);
    this.mobileSearch.addEventListener("input", handleSearch);
  }

  bindCategoryFilters(handler) {
    const buttons = document.querySelectorAll(".category-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        handler(e.target.getAttribute("data-category"));
      });
    });

    document
      .getElementById("clearFiltersBtn")
      .addEventListener("click", () => handler("All"));
  }

  bindModalEvents() {
    document
      .getElementById("openModalBtn")
      .addEventListener("click", () => this.openModal());
    document
      .getElementById("closeModalIcon")
      .addEventListener("click", () => this.closeModal());
    document
      .getElementById("cancelModalBtn")
      .addEventListener("click", () => this.closeModal());
    document
      .getElementById("modalBackdrop")
      .addEventListener("click", () => this.closeModal());
  }
}

class ProductController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.model.bindProductListChanged(this.onProductListChanged);

    this.view.bindAddProduct(this.handleAddProduct);
    this.view.bindSearchInput(this.handleSearchInput);
    this.view.bindCategoryFilters(this.handleCategoryFilter);
    this.view.bindModalEvents();

    this.onProductListChanged(
      this.model.getFilteredProducts(),
      this.model.currentCategory,
    );
  }

  onProductListChanged = (products, currentCategory) => {
    this.view.displayProducts(products, currentCategory);
  };

  handleAddProduct = (title, price, category, condition, image) => {
    this.model.addProduct(title, price, category, condition, image);
    this.model.setCategory("All");
  };

  handleSearchInput = (query) => {
    this.model.setSearchQuery(query);
  };

  handleCategoryFilter = (category) => {
    this.model.setCategory(category);
  };
}

const app = new ProductController(new ProductModel(), new ProductView());
