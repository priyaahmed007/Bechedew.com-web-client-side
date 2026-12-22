<div align="center">

# 🛍️ Bechedaw.com

### Buy smart. Sell easy. Trust the community.

**A trusted community marketplace for pre-owned goods in Bangladesh**

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge)
![BetterAuth](https://img.shields.io/badge/BetterAuth-FFC53D?style=for-the-badge)

🌐 **[Live Website](https://YOUR-SITE.vercel.app)** · ⚙️ **[Server Repository](https://github.com/priyaahmed007/YOUR-SERVER-REPO)** · 👩‍💻 **[Developer Portfolio](https://priya-ahmed.vercel.app/)**

</div>

---

## 📖 About the Project

Buying and selling used items through social media groups is messy. Nobody can check who a seller really is, searching for a product at a fair price takes forever, and payments often happen through risky cash or manual transfers.

**Bechedaw.com fixes this.** It is one organised marketplace where sellers are approved by an admin, every listing is reviewed before it goes public, payments are made securely online, and buyers can rate the sellers they deal with. An AI shopping assistant helps people find the right product faster.

This repository is the **client side** (the website people see and use). The server side lives in a separate repository.

---

## ✨ Key Features

### 🧑‍🤝‍🧑 Three roles, three dashboards

| Role | What they can do |
|---|---|
| 🛒 **Buyer** | Browse and search listings, save favourites, buy online, track orders, mark items delivered, leave reviews, download receipts, apply to become a seller |
| 🏪 **Seller** | Create, edit and delete listings, manage sales and shipping, see revenue and charts, buy like any other user |
| 🛡️ **Admin** | Manage users, sellers, listings, categories, orders, refunds, transactions and reviews, and watch platform-wide analytics |

### 🔎 Smart browsing
- Search by title and description
- Filter by category, price range, condition and location
- Sort by newest, price (low to high or high to low) and most viewed
- Pagination, all handled by the server so results are always fast and accurate

### 🔐 Trust and safety
- Sellers must be **approved by an admin** before they can sell
- Every new or edited listing goes through **admin approval**
- Buyers can only review items they actually received
- Banned or suspended accounts are blocked instantly
- Private pages are protected by role, and unauthorised visitors see a clear message

### 💳 Secure payments
- Checkout with **SSLCommerz**
- Prices always come from the database, never from the browser
- Payments are confirmed on the server before an order is marked paid
- Full payment history for buyers, sellers and admin

### 🤖 Bechedaw Assistant (AI)
A chat assistant powered by **Google Gemini**. Tell it what you want, for example *"a used phone under 30,000 BDT in Dhaka"*, and it recommends real listings from the marketplace. It never invents products, prices or availability, and it also answers questions about buying, selling, payments and reviews.

### 📊 Dashboards with charts
- Buyer: orders placed, total spent, wishlist, recent orders and reviews
- Seller: listings by status, orders received, revenue, pending shipments and monthly revenue chart
- Admin: users, sellers, listings, orders, revenue, monthly trends, popular categories and seller application trends

### 🔔 Notifications and feedback
- Toast messages for every success and error
- In-app notifications when listings or seller applications are approved or rejected, when an order arrives and when a payment succeeds
- Loading skeletons and friendly empty states so the screen is never blank

---

## 🗺️ Pages

| Public | Buyer | Seller | Admin |
|---|---|---|---|
| Home | Overview | Overview | Overview |
| Browse Listings | My Orders and order details | My Listings | Users and user details |
| Listing Details | My Reviews | Create and edit listing | Sellers |
| Categories | Wishlist | Sales and purchases | Approvals |
| About Us | Payments | Payments | Listings |
| Contact | Become a Seller | Profile and business details | Categories |
| Terms | Notifications | Notifications | Orders and refunds |
| Login and Register | Profile | | Transactions and reviews |
| 404 and Unauthorized | | | |

---

## 🎨 Design

- A clear visual identity with a consistent colour palette, typography and spacing
- Equal-size listing and category cards for a tidy grid
- Fully responsive on mobile, tablet and desktop, with a hamburger menu and scrollable tables
- Smooth animations with Motion, kept simple and purposeful
- Light, readable colour contrast throughout
- Profile menu with image, quick links and logout

---

## 🔑 Demo Accounts

| Role | Email | Password |
|---|---|---|
| 🛡️ Admin | admin@bechedaw.com | Admin123 |
| 🏪 Approved Seller | seller@bechedaw.com | Seller123 |
| ⏳ Pending Seller | pending@bechedaw.com | Seller123 |
| 🛒 Buyer | buyer@bechedaw.com | Buyer123 |
| 🚫 Banned User | banned@bechedaw.com | Buyer123 |

The login page has a one-click button for each account. Payments use the SSLCommerz sandbox, so no real money is ever charged.

---

## 🧰 Technologies and npm Packages

**Framework and language:** Next.js, React, TypeScript

**Styling and UI:** Tailwind CSS, shadcn/ui, Radix UI Slot, class-variance-authority, clsx, tailwind-merge, lucide-react, Motion, Sonner (toast notifications), Fontsource fonts

**Authentication:** BetterAuth with the MongoDB adapter, MongoDB driver

---

## 🔒 Security

All secret keys and database credentials are stored in environment variables and are never committed to GitHub.

---

## 👩‍💻 Developer

**Priya Ahmed**, Frontend Developer, CSE student at Southeast University, Dhaka, Bangladesh

🌐 [Portfolio](https://priya-ahmed.vercel.app/) · 💼 [LinkedIn](https://www.linkedin.com/in/priyaahmed007/) · 🐙 [GitHub](https://github.com/priyaahmed007) · 𝕏 [X](https://x.com/PriyaaAhmed)

<div align="center">

**⭐ If you like this project, please give it a star!**

</div>
