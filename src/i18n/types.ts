import type { Meal, OrderStatus } from '../types';

export type LanguageCode = 'en' | 'ml' | 'ta' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  htmlLang: string;
}

export type ValidationErrorKey =
  | 'requiredName'
  | 'minName'
  | 'requiredPhone'
  | 'invalidPhone'
  | 'requiredHall'
  | 'requiredDate'
  | 'pastDate';

export interface TranslationSchema {
  common: {
    skipToMain: string;
    appName: string;
    boardName: string;
    navOrderMeals: string;
    navStaffOrders: string;
    primaryNavAria: string;
    languageLabel: string;
    footerLine: string;
    footerTimings: string;
    retry: string;
    closeDialog: string;
    loading: string;
    reset: string;
    clear: string;
  };
  categories: Record<Meal['category'], string>;
  statuses: Record<OrderStatus, string>;
  validation: Record<ValidationErrorKey, string>;
  orderPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    centreLabel: string;
    loadingCentres: string;
    centresErrorTitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearchAria: string;
    mealsHeading: string;
    showingMeals: string; // {shown} {total}
    loadingMealsAria: string;
    mealsErrorTitle: string;
    emptyCentreTitle: string;
    emptyCentreBody: string;
    emptySearchTitle: string; // {query}
    emptySearchBody: string;
    clearSearchButton: string;
    addToCart: string;
    addMealAria: string; // {name}
    unavailable: string;
    unavailableAria: string; // {name}
    inCartBadge: string; // {count}
    switchTitle: string;
    switchDescription: string;
    switchBodySingle: string; // {centre} {count}
    switchBodyPlural: string; // {centre} {count}
    keepCart: string;
    clearAndSwitch: string;
  };
  cart: {
    heading: string;
    clearAll: string;
    emptyTitle: string;
    emptySubtitle: string;
    eachLabel: string; // {price}
    decreaseQtyAria: string; // {name}
    increaseQtyAria: string; // {name}
    quantityAria: string; // {name}
    remove: string;
    removeAria: string; // {name}
    orderTotal: string;
  };
  orderForm: {
    heading: string;
    subtitle: string;
    pilgrimNameLabel: string;
    pilgrimNamePlaceholder: string;
    phoneLabel: string;
    phoneHint: string;
    phonePlaceholder: string;
    diningHallLabel: string;
    hallsErrorTitle: string;
    loadingHallsOption: string;
    noHallsOption: string;
    mealDateLabel: string;
    mealDateHint: string;
    emptyCartWarning: string;
    validatedReady: string;
    submitErrorTitle: string;
    placeOrder: string;
    placingOrder: string;
  };
  confirmation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    orderNumber: string;
    mealDate: string;
    diningHall: string;
    summaryHeading: string;
    totalPaid: string;
    placeAnotherOrder: string;
  };
  staff: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filtersAria: string;
    filterDateLabel: string;
    filterStatusLabel: string;
    statusAll: string;
    filterPhoneLabel: string;
    filterPhonePlaceholder: string;
    loadingOrders: string;
    ordersErrorTitle: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    tableDate: string;
    tablePilgrim: string;
    tablePhone: string;
    tableMeals: string;
    tableTotal: string;
    tableStatus: string;
    tableAction: string;
    mobilePhone: string;
    mobileMeals: string;
    mobileTotal: string;
    cancel: string;
    cancelOrder: string;
    cancelOrderAria: string; // {orderNumber} {pilgrimName}
    cancelledSuccess: string; // {orderNumber} {pilgrimName}
    cancelModalTitle: string;
    cancelModalDescription: string;
    cancelModalBody: string; // {orderNumber} {pilgrimName} {amount}
    keepOrder: string;
    confirmCancel: string;
    cancelling: string;
    paginationAria: string;
    showingRange: string; // {start} {end} {total}
    previous: string;
    next: string;
    pageIndicator: string; // {page} {totalPages}
  };
}
