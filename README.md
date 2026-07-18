# BizAutomate: Business Automation Platform

![BizAutomate Dashboard Overview](./client/public/crm_dashboard.png)

**BizAutomate** is a comprehensive, open-source Business Automation Platform designed to streamline operations, enhance client interactions, and boost overall efficiency for businesses of any size. Built on the modern MERN stack, it provides a powerful, highly customizable CRM experience tailored to your specific workflows.

---

## 🌟 Key Features & Capabilities

### 1. Dynamic Business Analytics
Harness the power of your data to make smarter decisions. Our analytics dashboard includes:
- **Revenue Tracker**: Monitor your incoming revenue and track deal conversion success rates.
- **Sales Funnel Pipeline**: Visualize your lead conversion rates in a beautiful funnel chart, from "New Lead" to "Closed Won."
- **Task & Activity Metrics**: Track team performance and task completion rates to optimize internal workflows.

### 2. Comprehensive Lead & Contact Management
Never let a prospect slip through the cracks.
- **Dynamic Lead Statuses**: Categorize leads instantly as Active, Pending, or Closed.
- **Communication History**: Log all outbound calls, emails, and text messages sent to clients natively within the platform.
- **Custom Data Import**: Seamlessly import your existing client list via CSV or Excel using ExcelJS and Papaparse.

### 3. Inventory & Products Module (NEW)
A centralized hub for tracking your business assets, products, or services.
- **Service/Product Tracking**: Keep an organized catalog of your offerings.
- **Status & Pricing**: Track specific items, their current availability, and pricing strategies.
- **Automated Reporting**: Instantly generate beautiful brochures and reports via Puppeteer and PDFKit.

### 4. Smart Task Management
Keep your day organized and prioritized.
- **Kanban & Calendar Views**: Powered by FullCalendar and React Beautiful DnD, manage your internal tasks and client meetings effortlessly.
- **Color-Coded Statuses**: Instantly identify tasks as Todo, In Progress, On Hold, or Completed with intuitive UI indicators.

---

## 🚀 Getting Started

Getting started with **BizAutomate** is a breeze. Whether you're an experienced developer or new to the stack, our step-by-step instructions will have you up and running in no time.

### Prerequisites
- Node.js (v14+)
- MongoDB running locally on `127.0.0.1:27017`

### Installation

```bash
# Clone the repository
git clone https://github.com/Raith18/CRM_RealEstate.git
cd CRM_RealEstate

# 1. Start the Backend Server
cd server
npm install
npm start

# 2. Start the Frontend Application
cd ../client
npm install
npm start
```
The application will launch automatically in your browser at `http://localhost:3000`.

---

## 🤝 Contributing
We believe in the power of collaboration! Join us in making BizAutomate even better. Whether you're a developer, designer, or business enthusiast, your contributions are invaluable. Check out our contribution guidelines and dive into our codebase.

## 📄 License
BizAutomate is released under the MIT License. Feel free to use, modify, and distribute the software in accordance with the license terms.
